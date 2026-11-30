const PRESERVED_WORDS = new Map([
  ["brl", "BRL"],
  ["cpc", "CPC"],
  ["gsaad", "GSAAd"],
  ["gmb", "GMB"],
  ["jf", "JF"],
  ["ma", "MA"],
  ["nh", "NH"],
  ["pr", "PR"],
  ["qr", "QR"],
  ["seo", "SEO"],
  ["utm", "UTM"]
]);

const PRESERVED_PHRASES = new Map([
  ["linkedin", "LinkedIn"],
  ["qrcode", "QRCode"]
]);

export const CANONICAL_QR_CODE_MEDIUM = "QRCode";

export function correctedFlyerValue(field, value) {
  if ((field === "source" || field === "term") && normalizeToken(value) === "gmcaccessflyer") {
    return "GMCAccessFlyer";
  }
  return null;
}

export function formatUtmValue(value) {
  const text = String(value ?? "").trim();
  if (!text) {
    return "";
  }

  const phrase = PRESERVED_PHRASES.get(normalizeToken(text));
  if (phrase) {
    return phrase;
  }

  return text
    .replace(/([a-z0-9])([A-Z])/gu, "$1 $2")
    .split(/[^a-zA-Z0-9]+/u)
    .filter(Boolean)
    .map(formatUtmToken)
    .join("");
}

export function formatUserEnteredUtmValue(value) {
  const text = String(value ?? "").trim();
  if (!text) {
    return "";
  }

  const phrase = PRESERVED_PHRASES.get(normalizeToken(text));
  if (phrase) {
    return phrase;
  }

  return text
    .replace(/([a-z0-9])([A-Z])/gu, "$1 $2")
    .split(/[^a-zA-Z0-9]+/u)
    .filter(Boolean)
    .map(formatUserEnteredUtmToken)
    .join("");
}

export function normalizeUtmComparable(value) {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/gu, "");
}

export function isCanonicalQrCodeMedium(value) {
  return String(value ?? "").trim() === CANONICAL_QR_CODE_MEDIUM;
}

function formatUtmToken(token) {
  const normalized = normalizeToken(token);
  const preserved = PRESERVED_WORDS.get(normalized) ?? PRESERVED_PHRASES.get(normalized);
  if (preserved) {
    return preserved;
  }

  // Keep a leading acronym attached to the following title-cased word.
  if (/^[A-Z]{2,}[A-Z][a-z]/u.test(token)) return token;
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

function formatUserEnteredUtmToken(token) {
  const normalized = normalizeToken(token);
  const preserved = PRESERVED_WORDS.get(normalized) ?? PRESERVED_PHRASES.get(normalized);
  if (preserved) {
    return preserved;
  }

  return token.charAt(0).toUpperCase() + token.slice(1);
}

function normalizeToken(value) {
  return String(value ?? "").trim().toLowerCase();
}
