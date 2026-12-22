import workbookTaxonomy from "./workbook-taxonomy.js";

const manualClients = {
  fmb: {
    displayName: "FMB",
    aliases: ["fmb", "fimbel", "fimbel garage doors"],
    domains: ["fimbel.com"],
    taxonomyKey: "fmb",
    authoritativeTaxonomy: {
      sources: ["Facebook", "GMB", "Instagram", "LinkedIn", "ConstantContact"],
      mediums: ["Social", "Email"],
      campaigns: [
        "HomePage", "GarageDoors", "Products", "Commercial", "Services",
        "Locations", "AboutFimbel", "Resources", "Contact", "Community",
        "News", "MobileLinks", "EppingShowroom"
      ],
      terms: [
        "LandingPage", "ResidentialGarageDoors", "Styles", "Materials",
        "AllProducts", "Residential", "Amarr", "CHI", "FADS", "Commercial",
        "Trac-Rite", "CommercialGarageDoors", "LoadingDockSolutions",
        "GarageDoorInstallation", "GarageDoorRepair", "EmergencyRepair",
        "PanelReplacement", "GarageDoorOpenerInstallation", "MaintenancePlans",
        "Consultation", "Parts", "ServiceAreas", "GarageDoors",
        "GarageDoorOpeners", "Merrimack", "Epping", "FimbelPriceMatchGuarantee",
        "Careers", "CustomerReviews", "BuyingGuide", "TroubleshootingGuide", "10022026"
      ],
      contents: ["Learn", "Explore", "Contact", "Read", "Profile", "Header", "Footer"],
      combinations: []
    },
    guidance: {
      summary: "Use the highest-priority FMB campaign that fits the destination. Product catalogue filters stay in the destination URL and do not change the UTM naming rules.",
      fields: {
        campaign: {
          label: "Campaign — FMB reporting bucket",
          help: "Choose the highest-priority campaign that accurately describes the page or promotion.",
          placeholder: "GarageDoors"
        }
      },
      campaignProfiles: [
        ...["HomePage", "GarageDoors", "Products", "Commercial", "Services", "Locations", "AboutFimbel", "Resources", "Contact"].map((campaign) => ({
          priority: 1,
          campaign,
          guideline: "Use for pages and products within this section of the Fimbel website.",
          fields: {
            term: {
              label: "Term — Page, product, or filter",
              help: "Use LandingPage, the secondary page name, or the approved product filter name.",
              placeholder: "LandingPage"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or messaging used to engage the audience.",
              placeholder: "Learn"
            }
          }
        })),
        {
          priority: 2,
          campaign: "Community",
          guideline: "Use only for a specific community event, award, donation, or initiative. Enter that item's name as Term.",
          fields: {
            term: { label: "Term — Community item", help: "Use the compact name of the community activity.", placeholder: "CommunityEventName" },
            content: { label: "Content — Message or CTA", help: "Use Read, Learn, or the specific call to action.", placeholder: "Read" }
          }
        },
        {
          priority: 2,
          campaign: "News",
          guideline: "Use only for press releases. Use the publication date as a compact MMDDYYYY Term.",
          fields: {
            term: { label: "Term — Press release date", help: "Use the press release date in MMDDYYYY format.", placeholder: "10022026" },
            content: { label: "Content — Message or CTA", help: "Use Read, Learn, or the specific call to action.", placeholder: "Read" }
          }
        },
        {
          priority: 3,
          campaign: "MobileLinks",
          guideline: "Use only for destinations under /links.",
          fields: {
            term: { label: "Term — Mobile links page", help: "Use LandingPage for the main mobile-links page.", placeholder: "LandingPage" },
            content: { label: "Content — Link purpose", help: "Use Read, Learn, Explore, or Profile for a social profile.", placeholder: "Explore" }
          }
        },
        {
          priority: 3,
          campaign: "EppingShowroom",
          guideline: "Specialty campaign retained for manually configured Epping showroom activity."
        }
      ]
    }
  },
  studleys: {
    displayName: "Studleys",
    aliases: ["studley", "studleys", "studley's", "sfg"],
    domains: ["studleys.com", "plants.studleys.com", "studleys.isolvedhire.com"],
    taxonomyKey: "sfg",
    utmDefaults: {
      website: {
        source: "Navigation",
        medium: "Website",
        campaign: "PlantFinder",
        term: "",
        content: "PlantFinder"
      }
    },
    guidance: {
      summary: "Use the highest-priority Studleys campaign that fits the destination and message. The campaign standards below explain when to use each bucket and how to name Term and Content.",
      fields: {
        campaign: {
          label: "Campaign — Studleys reporting bucket",
          help: "Choose the highest-priority campaign that accurately describes the page or promotion.",
          placeholder: "Floral"
        }
      },
      campaignProfiles: [
        {
          priority: 1,
          campaign: "LimitedCampaign",
          guideline: "Use sparingly and only when determined by Ami or Matt. Example: GardenTour."
        },
        ...["Floral", "Houseplants", "GardenCenter", "Wedding", "Landscaping", "PlantFinder", "About"].map((campaign) => ({
          priority: 1,
          campaign,
          guideline: "Use for pages and products within this section of the website.",
          fields: {
            term: {
              label: "Term — Page or product",
              help: "Use LandingPage, the product category, or the specific product name.",
              placeholder: "LandingPage"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or the messaging used to engage the audience.",
              placeholder: "LearnMore"
            }
          }
        })),
        {
          priority: 1,
          campaign: "MetaAdCampaignName",
          displayName: "Meta Ad campaign name",
          guideline: "Use the Meta campaign name with no punctuation, spaces, or date.",
          source: "MetaAd",
          medium: "Social",
          fields: {
            term: {
              label: "Term — Meta ad set",
              help: "Use the Meta ad set name, excluding the campaign name.",
              placeholder: "AdSetName"
            },
            content: {
              label: "Content — Meta creative type",
              help: "Identify the creative format.",
              placeholder: "Static"
            }
          }
        },
        {
          priority: 2,
          campaign: "Community",
          guideline: "Use only for community events, awards, donations, and similar community activity.",
          fields: {
            term: {
              label: "Term — Community item",
              help: "Use the name of the community event, award, donation, or initiative.",
              placeholder: "CommunityEventName"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or the messaging used to engage the audience.",
              placeholder: "LearnMore"
            }
          }
        },
        {
          priority: 2,
          campaign: "Inspiration",
          displayName: "Inspiration (formerly News)",
          aliases: ["News"],
          guideline: "Use for inspirational or editorial content. Choose the most relevant area of business for cross-functional articles.",
          fields: {
            term: {
              label: "Term — Area of business",
              help: "Use the area of business, such as Floral, Houseplants, GardenCenter, or Landscaping.",
              placeholder: "Floral"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or the messaging used to engage the audience.",
              placeholder: "ReadMore"
            }
          }
        },
        {
          priority: 3,
          campaign: "MobileLinks",
          guideline: "Use only for destinations under /links.",
          fields: {
            content: {
              label: "Content — Link profile",
              help: "Use Profile when the destination represents a social profile.",
              placeholder: "Profile"
            }
          }
        },
        {
          priority: 3,
          campaign: "Website",
          guideline: "Use only for the home page unless another page does not fit a priority 1 campaign.",
          fields: {
            term: {
              label: "Term — Website page",
              help: "Use HomePage for the website home page.",
              placeholder: "HomePage"
            }
          }
        }
      ]
    }
  },
  gas: {
    displayName: "GAS",
    aliases: ["gas", "guardian angel", "guardian angel senior services"],
    domains: ["guardianangelseniorservices.com"],
    taxonomyKey: "gas",
    clientWideContents: ["Read", "Learn", "Explore"],
    guidance: {
      summary: "Use the highest-priority GAS campaign that fits the destination. Campaign standards are guidance for consistent reporting and do not block link creation.",
      fields: {
        campaign: {
          label: "Campaign — GAS reporting bucket",
          help: "Choose the highest-priority campaign that accurately describes the destination or promotion.",
          placeholder: "About"
        }
      },
      campaignProfiles: [
        {
          priority: 1,
          campaign: "LimitedCampaign",
          displayName: "Limited Campaign",
          guideline: "Use sparingly and only when determined by Ami or Matt. Example: GUIDE."
        },
        {
          priority: 1,
          campaign: "MetaAdCampaignName",
          displayName: "Meta Ad campaign name",
          guideline: "Use the Meta campaign name with no punctuation, spaces, or date. Example: Recruiting.",
          source: "MetaAd",
          medium: "Social",
          fields: {
            term: {
              label: "Term — Meta ad set",
              help: "Use the Meta ad set name minus the campaign name, plus location when applicable.",
              placeholder: "AdSetNameLocation"
            },
            content: {
              label: "Content — Creative type",
              help: "Identify the creative format as Static, Video, or Carousel.",
              placeholder: "Static"
            }
          }
        },
        ...["About", "Services"].map((campaign) => ({
          priority: 1,
          campaign,
          guideline: "Use for pages within this section of the website.",
          fields: {
            term: {
              label: "Term — Landing page",
              help: "Use LandingPage or the page name.",
              placeholder: "LandingPage"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or messaging used to engage.",
              placeholder: "LearnMore"
            }
          }
        })),
        {
          priority: 1,
          campaign: "Careers",
          guideline: "Use for pages within the Careers section of the website.",
          fields: {
            term: {
              label: "Term — Position or role",
              help: "Use the position or role being promoted.",
              placeholder: "RegisteredNurse"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or messaging used to engage.",
              placeholder: "ApplyNow"
            }
          }
        },
        {
          priority: 1,
          campaign: "Shop",
          guideline: "Use for pages within the Shop section of the website.",
          fields: {
            term: {
              label: "Term — Shop page",
              help: "Use LandingPage, Accessories, or Apparel.",
              placeholder: "LandingPage"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or messaging used to engage.",
              placeholder: "ShopNow"
            }
          }
        },
        {
          priority: 1,
          campaign: "Contact",
          guideline: "Use for pages within the Contact section of the website.",
          fields: {
            term: {
              label: "Term — Contact page",
              help: "Use LandingPage.",
              placeholder: "LandingPage"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or messaging used to engage.",
              placeholder: "ContactUs"
            }
          }
        },
        {
          priority: 2,
          campaign: "News",
          guideline: "Use for news content. Category and cross-functional article rules still need final business confirmation.",
          fields: {
            term: {
              label: "Term — News category",
              help: "Use the article category once the category standard is finalized.",
              placeholder: "CategoryTBD"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use the call to action or messaging used to engage.",
              placeholder: "ReadMore"
            }
          }
        },
        {
          priority: 3,
          campaign: "MobileLinks",
          guideline: "Use only for /links destinations. This is not currently used on the GAS website.",
          fields: {
            content: {
              label: "Content — Link profile",
              help: "Use Profile when the destination represents a social profile.",
              placeholder: "Profile"
            }
          }
        },
        {
          priority: 3,
          campaign: "Website",
          guideline: "Use only for the home page unless another page does not fit a priority 1 campaign.",
          fields: {
            term: {
              label: "Term — Website page",
              help: "Use HomePage for the website home page.",
              placeholder: "HomePage"
            },
            content: {
              label: "Content — Social profile",
              help: "Use Profile when the link is used on a social profile.",
              placeholder: "Profile"
            }
          }
        }
      ]
    }
  },
  jf: {
    displayName: "JF",
    aliases: ["jf", "just flow", "justflow"],
    domains: ["justflownh.com"],
    taxonomyKey: "jf"
  },
  rad: {
    displayName: "RAD",
    aliases: ["rad", "red arrow diner", "redarrowdiner"],
    domains: ["redarrowdiner.com"],
    taxonomyKey: "rad"
  },
  castle: {
    displayName: "Castle In The Clouds",
    aliases: ["castle", "castle in the clouds", "castleintheclouds", "cic"],
    domains: ["castleintheclouds.org"],
    taxonomyKey: "cic",
    excludedUtmSuggestions: {
      campaign: ["CATC25"]
    },
    utmValueAliases: {
      content: {
        ChristmasAtTheCastle: "CATC"
      }
    },
    guidance: {
      summary: "Use the highest-priority Castle campaign that fits the destination. Campaign standards keep website, event, development, education, and advertising reporting consistent.",
      fields: {
        campaign: {
          label: "Campaign — Castle reporting bucket",
          help: "Choose the highest-priority campaign that accurately describes the destination or promotion.",
          placeholder: "Visit"
        }
      },
      campaignProfiles: [
        {
          priority: 1,
          campaign: "LimitedCampaign",
          displayName: "Limited Campaign",
          guideline: "Use sparingly and only when determined by Ami or Amin. Example: GardenTour."
        },
        {
          priority: 1,
          campaign: "MetaAdCampaignName",
          displayName: "Meta Ad campaign name",
          guideline: "Use the Meta campaign name with no punctuation, spaces, or date. Example: EveryDayFlowers.",
          source: "MetaAd",
          medium: "Social",
          fields: {
            term: { label: "Term — Meta ad set", help: "Use the Meta ad set name without the campaign name.", placeholder: "AdSetName" },
            content: { label: "Content — Creative type", help: "Identify the creative format as Static, Video, or Carousel.", placeholder: "Static" }
          }
        },
        {
          priority: 1,
          campaign: "HomePage",
          guideline: "Use only for the Castle home page.",
          fields: {
            term: { label: "Term — Website page", help: "Use LandingPage for the home page.", placeholder: "LandingPage" },
            content: { label: "Content — Message or CTA", help: "Use Learn, Explore, or leave blank when no distinct CTA applies.", placeholder: "Learn" }
          }
        },
        ...[
          ["Visit", "HoursAndAdmission", "Use Visit, Learn, Explore, or leave blank."],
          ["ProgramsAndEvents", "UpcomingEvents", "Use the workbook-approved program or event CTA."],
          ["Dine", "CarriageHouseRestaurant", "Use Visit, Learn, Explore, Buy, or leave blank as appropriate."],
          ["WeddingsAndEvents", "CastleWeddings", "Use Learn, Explore, or leave blank."],
          ["Support", "Donate", "Use Support, Learn, Donate, Join, Sponsor, Volunteer, or leave blank as appropriate."],
          ["About", "History", "Use Learn, Explore, Contact, or leave blank as appropriate."]
        ].map(([campaign, termExample, contentHelp]) => ({
          priority: 1,
          campaign,
          guideline: "Use for stable pages within this section of the Castle website.",
          fields: {
            term: { label: "Term — Website page", help: "Use LandingPage or the compact page name from the approved taxonomy.", placeholder: termExample },
            content: { label: "Content — Message or CTA", help: contentHelp, placeholder: campaign === "Support" ? "Support" : "Learn" }
          }
        })),
        {
          priority: 2,
          campaign: "Calendar",
          guideline: "Use for events that do not fit ProgramsAndEvents or an Education-specific campaign.",
          fields: { term: { label: "Term — Event name", help: "Use the compact event name.", placeholder: "GuidedTours" } }
        },
        {
          priority: 2,
          campaign: "Ads",
          guideline: "Use only for paid advertising placements unrelated to a more specific campaign.",
          fields: {
            term: { label: "Term — Issue or section", help: "Use the issue or sub-publication name; repeat the publication when appropriate.", placeholder: "SpringIssue" }
          }
        },
        ...[
          ["Collateral", "Use only for collateral produced specifically for Castle in the Clouds.", "WebsitePageName"],
          ["Development", "Use only for development campaigns, not general website links.", "WebsitePageName"],
          ["Education", "Use only for education-specific topics and programs.", "ProgramName"],
          ["News", "Use for a specific press or news topic.", "Topic"]
        ].map(([campaign, guideline, placeholder]) => ({
          priority: 2,
          campaign,
          guideline,
          fields: { term: { label: "Term — Campaign detail", help: "Use the relevant website page, program, or topic.", placeholder } }
        })),
        {
          priority: 3,
          campaign: "MobileLinks",
          guideline: "Use only for destinations under /links.",
          fields: {
            term: { label: "Term — Mobile links page", help: "Use LandingPage for the mobile links landing page.", placeholder: "LandingPage" },
            content: { label: "Content — Link type", help: "Use Profile when the destination is a social or publication profile.", placeholder: "Profile" }
          }
        },
        {
          priority: 4,
          campaign: "Website",
          guideline: "Use only when no priority 1–3 campaign fits, after review with Ami or Amin."
        }
      ]
    }
  },
  "900": {
    displayName: "900",
    aliases: ["900", "900 degrees", "900degrees"],
    domains: ["900degrees.com"],
    taxonomyKey: "900"
  },
  ibe: {
    displayName: "IBE",
    aliases: ["ibe", "ibew2320", "ibew 2320", "ibew local 2320"],
    domains: ["ibew2320.org"],
    taxonomyKey: "ibe",
    authoritativeTaxonomy: {
      sources: ["Facebook", "GMB", "Instagram", "LinkedIn", "ConstantContact"],
      mediums: ["Social", "Email"],
      campaigns: ["HomePage", "WhatsNew", "NLRBNews", "UpcomingEvents", "PhotoGallery", "AboutUs", "Members", "MobileLinks"],
      terms: ["LandingPage", "ConstitutionByLaws", "ColletteLemayScholarship", "OfficersStaff", "MembershipBenefits", "MemberUpdates", "FindMyReps", "RegisterToVote"],
      contents: ["Shop", "Learn", "Explore", "Read", "Profile"],
      combinations: []
    },
    guidance: {
      summary: "Choose the campaign for the destination. Use Members for member resources and MobileLinks only for /links/.",
      campaignProfiles: [
        ["HomePage", "Use only for the IBEW Local 2320 homepage."],
        ["WhatsNew", "Use for the What's New section."],
        ["NLRBNews", "Use for the NLRB news feed."],
        ["UpcomingEvents", "Use for the upcoming events calendar."],
        ["PhotoGallery", "Use for the photo gallery."],
        ["AboutUs", "Use for the About Us section."],
        ["Members", "Use for member resources, benefits, scholarships, staff and voting pages."],
        ["MobileLinks", "Use only for /links/ once published."]
      ].map(([campaign, guideline]) => ({
        campaign, guideline, priority: campaign === "MobileLinks" ? 3 : 1,
        fields: {
          term: { label: "Term - Page", help: campaign === "Members" ? "Use the approved member page name." : "Use LandingPage.", placeholder: campaign === "Members" ? "MembershipBenefits" : "LandingPage" },
          content: { label: "Content - Message or CTA", help: campaign === "MobileLinks" ? "Use Read, Learn, Explore or leave blank. Use Profile for a social profile." : "Use Shop, Learn, Explore or leave blank.", placeholder: "Learn" }
        }
      }))
    }
  },
  lhc: {
    displayName: "LHC",
    aliases: ["lhc", "lna health careers", "lnahealthcareers"],
    domains: ["lnahealthcareers.com", "shop.lnahealthcareers.com"],
    taxonomyKey: "lhc",
    authoritativeTaxonomy: {
      sources: ["Facebook", "GMB", "Instagram", "LinkedIn"],
      mediums: ["Social"],
      campaigns: ["HomePage", "CertificatePrograms", "StudentResources", "AboutUs", "Admissions", "ContactUs", "RefundPolicy", "MobileLinks"],
      terms: ["LandingPage", "LicensedNursingAssistant", "LPNTrainingProgram", "MedicationNursingAssistant", "PhlebotomyTechnician", "MedicalAssistant", "CPRBasicLifeSupport", "EKGTechnician", "IVTherapy", "LNARefresherCourse", "PhlebotomyRefresherCourse", "TestingAndLicensing", "JobFairs", "ContinuingEducationUnits", "OurMission", "CustomStaffDevelopmentSolutions", "FacultyAndStaff", "JoinOurTeam", "FAQs", "OnlineApplication", "ScheduleYourLPNInterview", "ProgramCatalogAndHandbook", "CourseSchedules", "FinancialAssistance", "PurchaseScrubs"],
      contents: ["Read", "Learn", "Explore", "Meet", "Apply", "Register", "Schedule", "Shop", "Purchase", "Contact", "Profile"],
      combinations: []
    },
    guidance: {
      summary: "Choose the campaign for the destination section. Reserve MobileLinks for /links/.",
      campaignProfiles: [
        ["HomePage", "Use only for the LNA Health Careers homepage."],
        ["CertificatePrograms", "Use for the program directory and individual training or refresher courses."],
        ["StudentResources", "Use for testing and licensing, job fairs and continuing education."],
        ["AboutUs", "Use for organization, staff, careers and FAQ pages.", "For JoinOurTeam use Meet, Learn or Explore. Otherwise use Read, Learn or Explore."],
        ["Admissions", "Use for admissions, applications, interviews, schedules, financial assistance and scrubs.", "Use Apply or Register for applications, Schedule for interviews and Shop, Purchase or Explore for scrubs. Otherwise use Read, Learn or Explore."],
        ["ContactUs", "Use for the contact page.", "Use Shop, Learn or Explore."],
        ["RefundPolicy", "Use for the refund policy.", "Use Contact.", "Contact"],
        ["MobileLinks", "Use only for /links/ once published.", "Use Read, Learn or Explore. Use Profile for a social profile."]
      ].map(([campaign, guideline, help = "Use Read, Learn or Explore.", placeholder = "Learn"]) => ({
        campaign, guideline, priority: campaign === "MobileLinks" ? 3 : 1,
        fields: {
          term: { label: "Term - Page", help: "Use LandingPage or the approved page name.", placeholder: "LandingPage" },
          content: { label: "Content - Message or CTA", help: help + " Content may be left blank.", placeholder }
        }
      }))
    }
  },
  aaa: {
    displayName: "AAA",
    aliases: ["aaa", "aaa pump", "aaa pump service"],
    domains: ["aaapumpservice.com"],
    taxonomyKey: "aaa",
    clientWideContents: ["Read", "Learn", "Explore"],
    guidance: {
      summary: "Start with priority 1. Use Media or MobileLinks only when their specific destination rules apply.",
      fields: {
        campaign: {
          label: "Campaign - AAA reporting bucket",
          help: "Choose the highest-priority campaign that accurately describes the destination.",
          placeholder: "SewagePumpSales"
        },
        term: {
          label: "Term - Page or category",
          help: "Use LandingPage or the approved secondary-page name.",
          placeholder: "LandingPage"
        },
        content: {
          label: "Content - Message or CTA",
          help: "Use Read, Learn, Explore, or the messaging used to engage the audience.",
          placeholder: "Learn"
        }
      },
      campaignProfiles: [
        {
          priority: 1,
          campaign: "HomePage",
          guideline: "Use for the AAA Pump Service home page only.",
          fields: {
            term: { label: "Term - Home page", help: "Use LandingPage.", placeholder: "LandingPage" },
            content: { label: "Content - Message or CTA", help: "Use Read, Learn, Explore, or the messaging used to engage.", placeholder: "Learn" }
          }
        },
        ...[
          ["Careers", "Use for pages and opportunities within the Careers section."],
          ["SewagePumpSales", "Use for sewage pump sales pages and their approved product categories."],
          ["ElectricMotorSales", "Use for electric motor sales pages."],
          ["SewagePumpServiceAndInstallation", "Use for sewage pump service and installation pages and their approved categories."],
          ["ElectricMotorRepairs", "Use for electric motor repair pages."],
          ["AboutUs", "Use for About Us and its approved secondary pages."],
          ["Reviews", "Use for the Reviews page."]
        ].map(([campaign, guideline]) => ({
          priority: 1,
          campaign,
          guideline,
          fields: {
            term: { label: "Term - Page or category", help: "Use LandingPage or the approved secondary-page name.", placeholder: "LandingPage" },
            content: { label: "Content - Message or CTA", help: "Use Read, Learn, Explore, or the messaging used to engage.", placeholder: "Learn" }
          }
        })),
        {
          priority: 2,
          campaign: "Media",
          guideline: "Use only for media articles. Categorize the article as Pump, Motor, or Corporate.",
          fields: {
            term: { label: "Term - Media category", help: "Use Pump, Motor, or Corporate.", placeholder: "Pump" },
            content: { label: "Content - Article date", help: "Use the article date in compact numeric form.", placeholder: "11092026" }
          }
        },
        {
          priority: 3,
          campaign: "MobileLinks",
          guideline: "Use only for the /links destination.",
          fields: {
            term: { label: "Term - Mobile links page", help: "Use LandingPage.", placeholder: "LandingPage" },
            content: { label: "Content - Message or CTA", help: "Use Read, Learn, Explore, or the messaging used to engage.", placeholder: "Learn" }
          }
        }
      ]
    }
  },
  woodstone: {
    displayName: "Woodstone",
    aliases: ["woodstone", "woodstone homes"],
    domains: ["woodstonehomesnh.com"]
  },
  serenity: {
    displayName: "Serenity",
    aliases: ["serenity"],
    domains: []
  },
  vth: {
    displayName: "VTH",
    aliases: ["vth", "technology hill", "technology hill nh"],
    domains: ["technologyhillnh.com"],
    taxonomyKey: "vth",
    clientWideContents: ["Read", "Learn", "Explore", "ScheduleATour"],
    authoritativeTaxonomy: {
      sources: ["Facebook", "GMB", "Instagram", "LinkedIn", "MetaAd", "EventsPostcard"],
      mediums: ["Social", "QRCode", "Email"],
      campaigns: ["LimitedCampaign", "MetaAdCampaignName", "Ads", "HomePage", "TheVillage", "Apartments", "BookATour", "ContactUs", "SearchUnits", "NewsAndUpdates", "MobileLinks", "Website", "Collateral"],
      terms: ["LandingPage", "Amenities", "Lifestyle", "ChildCare", "PastEvents", "FAQs", "1Bedroom", "1BedroomWithDen", "2Bedroom", "3Bedroom", "BookATourWithErika", "BookATourWithRayshonda", "PrivacyAndUsageTerms"],
      contents: ["Read", "Learn", "Explore", "Book", "Contact", "Search", "ScheduleATour", "Scan", "Static", "Video", "Carousel", "Profile"],
      combinations: []
    },
    guidance: {
      summary: "Use the highest-priority VTH campaign that fits the destination. Stable website pages use the approved ecosystem values; dated news and specialty campaigns require campaign-specific input.",
      fields: {
        campaign: {
          label: "Campaign — VTH reporting bucket",
          help: "Choose the highest-priority campaign that accurately describes the page or promotion.",
          placeholder: "TheVillage"
        }
      },
      campaignProfiles: [
        {
          priority: 1,
          campaign: "HomePage",
          guideline: "Use only for the VTH home page.",
          fields: {
            term: {
              label: "Term — Website page",
              help: "Use LandingPage for the website home page.",
              placeholder: "LandingPage"
            },
            content: {
              label: "Content — Message or CTA",
              help: "Use Read, Learn, Explore, or leave blank when no distinct CTA applies.",
              placeholder: "Learn"
            }
          }
        },
        { priority: 1, campaign: "LimitedCampaign", displayName: "Limited Campaign", guideline: "Use sparingly and only when determined by Ami or Amin." },
        {
          priority: 1, campaign: "MetaAdCampaignName", displayName: "Meta Ad campaign name",
          guideline: "Use the Meta campaign name with no punctuation, spaces, or date.", source: "MetaAd", medium: "Social",
          fields: {
            term: { label: "Term — Meta ad set", help: "Use the Meta ad set name minus the campaign name, plus location when applicable.", placeholder: "AdSetNameLocation" },
            content: { label: "Content — Creative type", help: "Identify the creative format as Static, Video, or Carousel.", placeholder: "Static" }
          }
        },
        {
          priority: 1, campaign: "Ads",
          guideline: "Use for paid placements unless the more specific Meta Ad campaign standard applies.",
          fields: {
            term: { label: "Term — Destination page", help: "Use LandingPage or the compact destination page name.", placeholder: "LandingPage" },
            content: { label: "Content — Message or CTA", help: "Use the approved call to action, such as ScheduleATour.", placeholder: "ScheduleATour" }
          }
        },
        ...["TheVillage", "Apartments"].map((campaign) => ({
          priority: 1, campaign, displayName: campaign === "TheVillage" ? "The Village" : undefined,
          guideline: "Use for stable pages within this section of the VTH website.",
          fields: {
            term: { label: "Term — Website page", help: "Use LandingPage or the compact page name from the approved taxonomy.", placeholder: campaign === "TheVillage" ? "Amenities" : "1Bedroom" },
            content: { label: "Content — Message or CTA", help: "Use Read, Learn, Explore, or leave blank when no distinct CTA applies.", placeholder: "Learn" }
          }
        })),
        ...[["BookATour", "Book", "Book"], ["ContactUs", "Contact", "Contact"], ["SearchUnits", "Search or Explore", "Search"]].map(([campaign, allowed, placeholder]) => ({
          priority: 1, campaign, guideline: "Use for this dedicated VTH destination.",
          fields: {
            term: { label: "Term — Website page", help: campaign === "BookATour" ? "Use LandingPage or the compact booking page name." : "Use LandingPage.", placeholder: campaign === "BookATour" ? "BookATourWithErika" : "LandingPage" },
            content: { label: "Content — Message or CTA", help: `Use ${allowed}, or leave blank when no distinct CTA applies.`, placeholder }
          }
        })),
        {
          priority: 2, campaign: "NewsAndUpdates", displayName: "News and Updates",
          guideline: "Use for a specific news or event item after confirming the event workflow.",
          fields: {
            term: { label: "Term — Publication date", help: "Use the news date in YYMMDD format.", placeholder: "261102" },
            content: { label: "Content — Message or CTA", help: "Use Read, Learn, Explore, or leave blank.", placeholder: "Read" }
          }
        },
        { priority: 2, campaign: "Collateral", guideline: "Specialty campaign retained for manually configured VTH collateral." },
        { priority: 3, campaign: "MobileLinks", guideline: "Use only for /links destinations. VTH does not currently have this page.", fields: { content: { label: "Content — Link purpose", help: "Use Profile when the destination represents a social profile.", placeholder: "Profile" } } },
        { priority: 4, campaign: "Website", guideline: "Use only when no higher-priority VTH campaign fits, after review with Ami or Amin. The Privacy and Usage Terms page belongs here.", fields: { term: { label: "Term — Website page", help: "Use PrivacyAndUsageTerms for the legal page.", placeholder: "PrivacyAndUsageTerms" } } }
      ]
    }
  }
};

const staticChannels = {
  facebook: {
    displayName: "Facebook",
    aliases: ["facebook", "fb"],
    assetType: "social",
    requiresQr: false,
    utmDefaults: {
      source: "Facebook",
      medium: "Social",
      campaign: null,
      term: "",
      content: ""
    }
  },
  instagram: {
    displayName: "Instagram",
    aliases: ["instagram", "ig"],
    assetType: "social",
    requiresQr: false,
    utmDefaults: {
      source: "Instagram",
      medium: "Social",
      campaign: null,
      term: "",
      content: ""
    }
  },
  linkedin: {
    displayName: "LinkedIn",
    aliases: ["linkedin", "li"],
    assetType: "social",
    requiresQr: false,
    utmDefaults: {
      source: "LinkedIn",
      medium: "Social",
      campaign: null,
      term: "",
      content: ""
    }
  },
  email: {
    displayName: "Email",
    aliases: ["email", "newsletter"],
    assetType: "email",
    requiresQr: false,
    utmDefaults: {
      source: "Newsletter",
      medium: "Email",
      campaign: null,
      term: "",
      content: ""
    }
  },
  pr: {
    displayName: "PR",
    aliases: ["pr", "press"],
    assetType: "pr",
    requiresQr: false,
    utmDefaults: {
      source: "Press",
      medium: "PR",
      campaign: null,
      term: "",
      content: ""
    }
  },
  qr: {
    displayName: "QR",
    aliases: ["qr", "flyer", "print", "brochure", "postcard"],
    assetType: "offline",
    requiresQr: true,
    utmDefaults: {
      source: "QR",
      medium: "Offline",
      campaign: null,
      term: "",
      content: ""
    }
  },
  google_ads: {
    displayName: "Google Ads",
    aliases: ["google ads", "gads", "google_ads", "googleads"],
    assetType: "paid",
    requiresQr: false,
    utmDefaults: {
      source: "Google",
      medium: "CPC",
      campaign: null,
      term: "",
      content: ""
    }
  },
  website: {
    displayName: "Website",
    aliases: ["website", "site", "navigation", "plant finder", "plantfinder"],
    assetType: "owned",
    requiresQr: false,
    utmDefaults: {
      source: "Website",
      medium: "Website",
      campaign: "Website",
      term: "",
      content: ""
    }
  },
  domain: {
    displayName: "Domain",
    aliases: ["domain", "direct", "vanity domain"],
    assetType: "owned",
    requiresQr: false,
    utmDefaults: {
      source: "Domain",
      medium: "Domain",
      campaign: "Website",
      term: "",
      content: ""
    }
  }
};

const manualTaxonomyMappings = new Set(
  Object.values(manualClients)
    .map((client) => client.taxonomyKey)
    .filter(Boolean)
);

const workbookClients = Object.fromEntries(
  Object.entries(workbookTaxonomy.clients ?? {})
    .filter(([key]) => !manualTaxonomyMappings.has(key))
    .map(([key, client]) => [
      key,
      {
        displayName: client.displayName,
        aliases: uniqueValues([client.code, client.displayName, key]),
        domains: extractDomains(client.exampleDestinations ?? []),
        taxonomyKey: key
      }
    ])
);

const clients = attachTaxonomy({
  ...workbookClients,
  ...manualClients
});

export default {
  assetTypes: ["social", "email", "pr", "offline", "paid", "owned"],
  globalUtmSuggestions: {
    medium: ["QRCode"]
  },
  workbookTaxonomy,
  clients,
  channels: staticChannels,
  campaignLabelAliases: {
    guide: "guide",
    flyer: "flyer",
    brochure: "brochure"
  }
};

function attachTaxonomy(clientsByKey) {
  return Object.fromEntries(
    Object.entries(clientsByKey).map(([key, client]) => {
      return [key, {
        ...client,
        taxonomy: null
      }];
    })
  );
}

function extractDomains(urls) {
  const domains = new Set();

  urls.forEach((url) => {
    try {
      domains.add(new URL(url).hostname.toLowerCase());
    } catch {
      // ignore invalid workbook examples
    }
  });

  return [...domains];
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean).map((value) => String(value).trim()))];
}
