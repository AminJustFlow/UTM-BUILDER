import { NodeResponse } from "../http/response.js";
import { BRAND_HEAD_HTML, renderJustFlowShellStyles, renderJustFlowSidebar, renderJustFlowTopbar, renderJustFlowThemeScript } from "./app-shell.js";
import { friendlyActorName } from "../services/utm-library-service.js";

const origins = { manual: "Manually created", generated: "Generated library", imported: "Other imports", unknown: "Unknown" };
const sorts = { client: "Client, then campaign", campaign: "Campaign A–Z", date: "Newest first", creator: "Creator A–Z" };
const esc = value => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const compare = (a, b) => a.localeCompare(b, "en", { numeric: true });
const localDay = date => [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");

function metadata(raw) {
  try { return typeof raw === "string" ? JSON.parse(raw) ?? {} : raw ?? {}; }
  catch { return {}; }
}

function attribution(row, previous) {
  const raw = metadata(row.raw_payload);
  if (raw.original_request_id && !raw.duplicated_from_request_id) {
    return previous.get(Number(raw.original_request_id)) ?? { origin: "unknown", name: "Unknown", actor: "", created: "" };
  }
  const imported = row.status === "imported" || [raw.source, row.source_user_id].some(v => ["utm_csv_import", "xlsx_import"].includes(v));
  const generated = /^[a-z0-9]+ starter database\s*\|/i.test(row.original_message ?? "");
  const manual = ["utm_builder", "utm_library_editor"].includes(raw.source);
  const actor = /^user:\d+$/.test(row.source_user_id) ? row.source_user_id : "";
  return {
    origin: imported ? (generated ? "generated" : "imported") : manual ? "manual" : "unknown",
    actor, name: actor ? friendlyActorName(row.source_user_name) : "Unattributed",
    created: row.created_at
  };
}

export function reviewItems(rows, library, rules) {
  // Rows arrive in insertion order. Keep original ownership across repeated requests.
  const previous = new Map(), current = new Map();
  for (const row of rows) {
    const key = row.fingerprint || row.id;
    const owner = current.get(key)?.owner ?? attribution(row, previous);
    previous.set(Number(row.id), owner);
    if (!row.archived_at) current.set(key, { row, owner });
  }
  return Array.from(current.values(), ({ row, owner }) => {
    const item = library.mapRow(row);
    const client = rules.normalizeClient(item.client, item.destinationUrl) ?? item.client;
    const date = new Date(owner.created || NaN);
    return {
      ...owner, client, label: rules.getClientDisplayName(client) || client,
      day: Number.isFinite(+date) ? localDay(date) : "", time: +date || 0,
      campaign: item.utmCampaign || "", source: item.utmSource, medium: item.utmMedium,
      term: item.utmTerm, content: item.utmContent, destination: item.destinationUrl,
      tracked: item.finalLongUrl, bitly: item.shortUrl
    };
  });
}

function csv(items) {
  const quote = value => {
    const text = String(value ?? "");
    return '"' + (/^\s*[=+@-]/.test(text) ? "'" : "") + text.replaceAll('"','""') + '"';
  };
  const rows = [["Creator","Creation date","Origin","Client","Campaign","Source","Medium","Term","Content","Destination URL","Tracked URL","Bitly"]];
  for (const i of items) rows.push([i.name,i.day,origins[i.origin],i.label,i.campaign,i.source,i.medium,i.term,i.content,i.destination,i.tracked,i.bitly]);
  return "\uFEFF" + rows.map(row => row.map(quote).join(",")).join("\r\n");
}

const size = 50;
export async function reviewReport(request, suffix, library, rules) {
  const items = reviewItems(await library.requestRepository.listReviewRows(), library, rules);
  const q = request.query;
  const me = "user:" + request.user.id;
  const clients = new Map(), creators = new Map(), campaigns = new Set();
  for (const i of items) {
    clients.set(i.client,i.label);
    if (i.actor) creators.set(i.actor,i.name);
    if (i.campaign) campaigns.add(i.campaign);
  }
  const ordered = map => [...map].sort((a,b) => compare(a[1],b[1]));
  const choices = {
    client: [["","All clients"], ...ordered(clients)],
    campaign: [["","All campaigns"], ...[...campaigns].sort(compare).map(c => [c,c])],
    creator: [["others","Created by others"],["me","Created by me"],["all","Everyone"],...ordered(creators)],
    origin: [...Object.entries(origins),["all","All links"]],
    sort: Object.entries(sorts)
  };
  const f = {};
  for (const [key, options] of Object.entries(choices)) {
    f[key] = String(q[key] ?? options[0][0]);
    if (!options.some(([v]) => v === f[key])) options.push([f[key],"Unavailable selection"]);
  }
  for (const key of ["from","to"]) {
    f[key] = String(q[key] ?? "");
    if (f[key] && (!/^\d{4}-\d\d-\d\d$/.test(f[key]) || localDay(new Date(f[key]+"T12:00:00")) !== f[key])) {
      return NodeResponse.text("Invalid creation date.",400);
    }
  }
  if (f.from && f.to && f.from > f.to) return NodeResponse.text("The start date must precede or match the end date.",400);
  const matches = items.filter(i =>
    (!f.client || f.client === i.client) && (!f.campaign || f.campaign === i.campaign)
    && (f.origin === "all" || i.origin === f.origin)
    && (f.creator === "all" || (i.actor && (f.creator === "others" ? i.actor !== me : i.actor === (f.creator === "me" ? me : f.creator))))
    && (!f.from || i.day >= f.from) && (!f.to || (i.day && i.day <= f.to))
  );
  const byGroup = (a,b) => compare(a.label,b.label) || compare(a.client,b.client) || compare(a.campaign,b.campaign);
  matches.sort((a,b) => {
    const primary = f.sort === "creator" ? compare(a.name,b.name) : f.sort === "campaign" ? compare(a.campaign,b.campaign) : f.sort === "date" ? b.time-a.time : 0;
    return primary || byGroup(a,b) || b.time-a.time;
  });
  const headers = { "Cache-Control": "private, no-store" };
  if (suffix === ".csv") return NodeResponse.text(csv(matches),200,{
    ...headers, "Content-Type":"text/csv; charset=utf-8", "Content-Disposition":'attachment; filename="utm-review.csv"'
  });
  const print = suffix === "/print";
  const pages = Math.max(1,Math.ceil(matches.length/size));
  const page = Math.min(pages,Math.max(1,parseInt(q.page,10)||1));
  const params = esc(new URLSearchParams(f).toString());
  const select = (key,label) => `<label>${label}<select name="${key}">${choices[key].map(([value,text]) =>
    `<option value="${esc(value)}"${value === f[key] ? " selected" : ""}>${esc(text)}</option>`).join("")}</select></label>`;
  const summary = ["client","campaign","creator","origin"].map(k => choices[k].find(([v]) => v === f[k])[1])
    .concat(f.from || f.to ? (f.from || "Beginning") + " through " + (f.to || "today") : "All dates").map(esc).join(" · ");
  const form = `<form action="/utms/review" class="filters">
    ${select("client","Client")}${select("campaign","Campaign")}${select("creator","Created by")}${select("origin","Link origin")}
    <label>Created from<input type="date" name="from" value="${f.from}"></label>
    <label>Created through<input type="date" name="to" value="${f.to}"></label>${select("sort","Sort")}
    <div><button class="btn primary">Apply filters</button> <a href="/utms/review">Reset</a></div>
    </form>
    <script>
      try {sessionStorage.setItem("utm-review-${Number(request.user.id)}",location.search)} catch {}
      const form=document.querySelector("form.filters");
      form.from.onchange=()=>form.to.min=form.from.value;
      form.to.onchange=()=>form.from.max=form.to.value;
      form.from.onchange(); form.to.onchange();
    </script>`;
  const visible = print ? matches.slice().sort(byGroup) : matches.slice((page-1)*size,page*size);
  const pagination = pages > 1 ? `<nav>${page>1 ? `<a href="?${params}&amp;page=${page-1}">Previous</a>` : ""}
    Page ${page} of ${pages} ${page<pages ? `<a href="?${params}&amp;page=${page+1}">Next</a>` : ""}</nav>` : "";
  const content = `<div class="review">
    <div class="actions"><a href="/utms">← Link Library</a>
    ${print ? '<button class="btn" onclick="window.print()">Print / Save PDF</button>' :
      `<a class="btn" target="_blank" rel="noopener" href="/utms/review/print?${params}">Print / Save PDF</a>
       <a class="btn" href="/utms/review.csv?${params}">Download Review CSV</a>`}</div>
    <h1>${print ? "Just Flow · UTM Review" : "Review UTMs"}</h1>
    ${print ? "Generated " + localDay(new Date()) : form}
    <p><strong>${matches.length} links</strong> · ${summary}</p>
    ${!print ? "<p>For imports, Created by identifies the uploader. Exports include all matching pages.</p>" : ""}
    ${reportTable(visible,matches,print || f.sort === "client")}
    ${print ? "" : pagination}</div>`;
  const shell = print ? content : `<div class="app">${renderJustFlowSidebar("library",{standaloneUtm:true,user:request.user})}
    <main class="main">${renderJustFlowTopbar({section:"Link Library",title:"Review UTMs",showSearch:false})}<div class="page">${content}</div></main></div>`;
  return NodeResponse.text(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Just Flow · UTM Review</title>${BRAND_HEAD_HTML}<style>${print ? "" : renderJustFlowShellStyles()}${styles}</style></head>
    <body>${print ? "" : renderJustFlowThemeScript()}${shell}</body></html>`,200,{...headers,"Content-Type":"text/html; charset=utf-8"});
}

function link(url) {
  return /^https?:\/\//i.test(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url)}</a>` : esc(url || "—");
}

function reportTable(rows, all, grouped) {
  if (!rows.length) return "<p>No matching links. Try expanding the filters.</p>";
  const totals = new Map();
  for (const i of all) {
    for (const key of [i.client, JSON.stringify([i.client,i.campaign])]) totals.set(key,(totals.get(key)||0)+1);
  }
  let last;
  const body = rows.map(i => {
    const heading = grouped && (last?.client !== i.client || last?.campaign !== i.campaign)
      ? `<tr class="group"><th colspan="6">${esc(i.label)} (${totals.get(i.client)}) · ${esc(i.campaign || "Not set")} (${totals.get(JSON.stringify([i.client,i.campaign]))})</th></tr>` : "";
    last = i;
    return `<tbody>${heading}<tr>
      <td>${esc(i.day || "Unknown")}<br><strong>${esc(i.name)}</strong><br>${origins[i.origin]}</td>
      <td>${esc(i.label)}<br>${esc(i.campaign)}</td>
      <td>${esc(i.source)}<br>${esc(i.medium)}</td>
      <td>${esc(i.term || "Not set")}<br>${esc(i.content || "Not set")}</td>
      <td>Destination · ${link(i.destination)}<br>Tracked · ${link(i.tracked)}</td>
      <td>${link(i.bitly)}</td></tr></tbody>`;
  }).join("");
  return `<div class="report-scroll"><table><colgroup><col style="width:15%"><col style="width:14%"><col style="width:12%"><col style="width:14%"><col style="width:33%"><col style="width:12%"></colgroup>
    <thead><tr><th>Date / Creator / Origin</th><th>Client / Campaign</th><th>Source / Medium</th><th>Term / Content</th><th>Links</th><th>Bitly</th></tr></thead>
    ${body}</table></div>`;
}

const styles = `
.review{font:14px/1.45 system-ui,sans-serif;min-width:0}
.review .actions,.review nav{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:16px 0}
.review .actions>a:first-child{margin-right:auto}
.review .filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;align-items:end;padding:18px;background:var(--surface,white);border:1px solid var(--border,#ddd);border-radius:10px}
.review label{display:grid;gap:5px;font-weight:600}
.review select,.review input{min-width:0;width:100%;padding:8px;border-radius:6px;color:inherit;background:var(--surface-2,white);border:1px solid var(--border,#ccc)}
.review .report-scroll{overflow:auto}
.review table{width:100%;min-width:920px;table-layout:fixed;border-collapse:collapse;font-size:12px}
.review th,.review td{text-align:left;vertical-align:top;padding:9px;white-space:normal;overflow-wrap:anywhere;border-bottom:1px solid var(--border,#ccc)}
.review .group th{background:var(--surface-2,#eff3fa);border-top:2px solid var(--accent,#4651bb)}
.review td a{color:var(--accent,#364ba5)}
@page{size:landscape;margin:10mm}
@media print{
.review .actions{display:none}
.review .report-scroll{overflow:visible}
.review table{min-width:0;font-size:8pt}
.review th,.review td{padding:4pt}
.review thead{display:table-header-group}
.review tbody,.review tr{break-inside:avoid}
.review td a{color:black;text-decoration:none}
}`;
