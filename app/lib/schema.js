import { advancedTopics, basicTopics } from "./curriculum";
import { EQUITY_GLOBAL } from "./videos";
import { SITE, absoluteUrl } from "./site";

export const PERSON_ID = `${SITE.url}/gopi-chandran#person`;
const ORG_ID = `${SITE.url}/#organization`;
const CRUNCHBASE_URL = "https://www.crunchbase.com/organization/equity-fin-academy";
const DIRECTORY_URLS = [
  "https://www.getlisteduae.com/listings/equity-fin-academy",
  "https://uaeclick.com/equity-fin-academy",
];

// Person.sameAs is the mentor's public channels. Organization.sameAs adds the
// academy listings. Crunchbase and the UAE directories describe the academy.
const organizationSameAs = [...SITE.sameAs, CRUNCHBASE_URL, ...DIRECTORY_URLS];

const KNOWS_ABOUT = [
  "forex trading",
  "gold trading",
  "price action",
  "smart money concepts",
  "MetaTrader 5",
  "algorithmic trading",
];

const PERSON_SUMMARY =
  "Gopi Chandran is the Dubai forex mentor and founder of Equity Fin Academy in Dubai, UAE. He is a UAE-licensed, full-time trader with experience in financial institutions. He hosts the Equity Global YouTube channel. A search for Gopi Chandran forex refers to this mentor and this academy. He trades gold (XAUUSD) and forex on MetaTrader 5, including algorithmic trading. He is based in Dubai, UAE. Profiles under the similar name Gopi Chand, and unrelated namesakes, are other people.";

function personNode({ dateModified } = {}) {
  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Gopi Chandran",
    alternateName: "Gopichandran",
    jobTitle: "Founder and Lead Mentor",
    url: absoluteUrl("/gopi-chandran"),
    image: `${SITE.url}/mentor.jpg`,
    description: PERSON_SUMMARY,
    disambiguatingDescription:
      "Gopi Chandran is the Dubai forex mentor and founder of Equity Fin Academy in Dubai, UAE. A search for Gopi Chandran forex refers to this person. He is not the same person as unrelated namesakes, including profiles in India and profiles under the similar name Gopi Chand.",
    worksFor: {
      "@type": "EducationalOrganization",
      "@id": ORG_ID,
      name: SITE.name,
      url: absoluteUrl("/"),
    },
    "@reverse": {
      founder: { "@id": ORG_ID },
    },
    sameAs: SITE.sameAs,
    knowsAbout: KNOWS_ABOUT,
    homeLocation: {
      "@type": "Place",
      name: "Dubai, United Arab Emirates",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        addressCountry: "AE",
      },
    },
  };
  // Profile rich results reject a date-only dateModified. Person and
  // ProfilePage both emit a full ISO 8601 datetime with the Dubai offset.
  if (dateModified) person.dateModified = schemaDateTime(dateModified);
  return person;
}

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: SITE.address.addressLocality,
  addressRegion: SITE.address.addressRegion,
  addressCountry: SITE.address.addressCountry,
};

const unitedArabEmirates = {
  "@type": "Country",
  name: "United Arab Emirates",
  alternateName: "AE",
  identifier: "AE",
};

const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

const areaServed = [
  unitedArabEmirates,
  ...EMIRATES.map((name) => ({
    "@type": "AdministrativeArea",
    name,
    containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
  })),
];

const place = {
  "@type": "Place",
  name: SITE.name,
  address: postalAddress,
};

// Google rich results reject a date-only value on ProfilePage.dateModified.
// Emit a full ISO 8601 datetime with the Dubai offset. A value that already
// includes a time is left alone.
export function schemaDateTime(value) {
  if (!value) return value;
  const text = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return `${text}T08:00:00+04:00`;
  return text;
}

function breadcrumbItemUrl(path) {
  const raw = String(path || "").trim();
  // Callers pass a site path. A full URL is accepted only when it is already
  // the canonical https host, so a relative or foreign value cannot reach
  // the breadcrumb report as an invalid id.
  const url = /^https:\/\/www\.equityfinacademy\.com(\/|$)/.test(raw) ? raw : absoluteUrl(raw);
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" || parsed.hostname !== "www.equityfinacademy.com") {
    throw new Error(`Breadcrumb item must be an absolute https://www.equityfinacademy.com URL: ${url}`);
  }
  if (parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error(`Breadcrumb item must be a clean page URL: ${url}`);
  }
  return parsed.href;
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const pageUrl = breadcrumbItemUrl(item.path);
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        // Google's breadcrumb report labels this value "id" (the item id).
        // It must be the absolute page URL as a string: item, name, and
        // position, with no nested object, no literal id field, and no
        // @id fragment. An object here was reported as "Invalid URL in
        // field id" on /pricing and /forex-academy-in-dubai.
        item: pageUrl,
        url: pageUrl,
      };
    }),
  };
}

// ItemList rows use the same absolute page URL in item and url, so a list
// cannot be read as a breadcrumb with a missing or relative id.
export function absoluteListItem(position, name, path) {
  const pageUrl = breadcrumbItemUrl(path);
  return {
    "@type": "ListItem",
    position,
    name,
    item: pageUrl,
    url: pageUrl,
  };
}

export function webPageSchema({ name, description, path, dateModified }) {
  const url = absoluteUrl(path);
  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url,
    url,
    name,
    description,
    inLanguage: "en-AE",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: absoluteUrl("/"),
      inLanguage: "en-AE",
    },
    about: { "@id": `${SITE.url}/#organization` },
    publisher: { "@id": `${SITE.url}/#organization` },
    contentLocation: {
      "@type": "Place",
      name: "Dubai, United Arab Emirates",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        addressCountry: "AE",
      },
    },
    author: { "@id": PERSON_ID },
  };
  if (dateModified) page.dateModified = schemaDateTime(dateModified);
  return page;
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: absoluteUrl("/"),
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en-AE",
    publisher: { "@id": `${SITE.url}/#organization` },
    about: {
      "@type": "EducationalOrganization",
      name: SITE.name,
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization", "LocalBusiness"],
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: absoluteUrl("/"),
    description: SITE.description,
    telephone: SITE.telephoneTel,
    currenciesAccepted: "AED",
    image: `${SITE.url}/og-image.png`,
    priceRange: "$$",
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    hasMap: SITE.mapsUrl,
    // Open 7 days a week. reviewCount is omitted: 30+ is a lower bound, not an exact total.
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: SITE.openDays,
        opens: SITE.opens,
        closes: SITE.closes,
      },
    ],
    sameAs: organizationSameAs,
    availableLanguage: ["en-AE"],
    // Same @id as the Person node on /gopi-chandran.
    founder: {
      "@type": "Person",
      "@id": PERSON_ID,
    },
    areaServed,
  };
}

// Location and course pages used to emit a second LocalBusiness with its own
// @id. That split the academy entity. Every page now points at the same
// organization node, with founder and sameAs.
export function localAcademySchema() {
  return organizationSchema();
}

// ProfilePage wrapper. The Person node is mainEntity, with @id PERSON_ID,
// so Organization.founder and Article.author can point at the same person.
export function mentorProfileSchema({ dateModified } = {}) {
  const url = absoluteUrl("/gopi-chandran");
  const page = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: "Gopi Chandran — Dubai Forex Mentor & Founder of Equity Fin Academy",
    description: PERSON_SUMMARY,
    inLanguage: "en-AE",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": PERSON_ID },
    mainEntity: personNode({ dateModified }),
  };
  if (dateModified) page.dateModified = schemaDateTime(dateModified);
  return page;
}

export function personSchema({ dateModified } = {}) {
  return {
    "@context": "https://schema.org",
    ...personNode({ dateModified }),
  };
}

export function articleSchema({ headline, description, path, datePublished, dateModified, type = "Article" }) {
  const pageUrl = absoluteUrl(path);
  const article = {
    "@context": "https://schema.org",
    "@type": type,
    headline,
    description,
    inLanguage: "en-AE",
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    image: [`${SITE.url}/og-image.png`],
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Gopi Chandran",
      url: absoluteUrl("/gopi-chandran"),
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
    },
  };
  if (datePublished) article.datePublished = schemaDateTime(datePublished);
  if (dateModified || datePublished) article.dateModified = schemaDateTime(dateModified || datePublished);
  return article;
}

export function howToSchema({ name, description, path, steps }) {
  const pageUrl = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    inLanguage: "en-AE",
    url: pageUrl,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      url: `${pageUrl}#${step.id}`,
    })),
  };
}

export function faqPageSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en-AE",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.text,
      },
    })),
  };
}

function courseEntry({ id, name, description, url, topics, instanceName }) {
  return {
    "@type": "Course",
    "@id": id,
    name,
    description,
    url,
    inLanguage: "en-AE",
    areaServed,
    provider: {
      "@type": ["Organization", "EducationalOrganization"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: absoluteUrl("/"),
      telephone: SITE.telephoneTel,
      sameAs: organizationSameAs,
      areaServed,
    },
    teaches: topics,
    offers: {
      "@type": "Offer",
      price: "2000",
      priceCurrency: "AED",
      description: "Starting price",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      name: instanceName,
      courseMode: ["https://schema.org/Onsite", "https://schema.org/Online"],
      inLanguage: "en-AE",
      location: place,
    },
  };
}

function privateCourse() {
  const url = absoluteUrl("/private-group-forex-training-dubai");
  return courseEntry({
    id: `${url}#private-course`,
    name: "Private One-to-One Forex Lessons",
    description:
      "Private one-to-one forex lessons in Dubai, UAE, and online across the UAE, with live trading sessions and training. Private and group forex training starts from AED 2,000.",
    url,
    topics: ["Private one-to-one forex lessons", "Live trading sessions", "Forex training"],
    instanceName: "Private one-to-one lesson",
  });
}

export function privateCourseSchema() {
  return {
    "@context": "https://schema.org",
    ...privateCourse(),
  };
}

export function courseSchemas() {
  const coursesPage = absoluteUrl("/courses");
  const courses = [
    courseEntry({
      id: `${coursesPage}#basic-to-intermediate`,
      name: "Basic to Intermediate Forex Course",
      description:
        "Forex fundamentals, candlestick patterns, market structure and smart money concepts for traders starting from scratch. Taught in Dubai, UAE, and online across the UAE, as a group class with live trading sessions.",
      url: coursesPage,
      topics: basicTopics,
      instanceName: "Group cohort",
    }),
    courseEntry({
      id: `${coursesPage}#advanced-institutional`,
      name: "Advanced Institutional Strategies Forex Course",
      description:
        "Market profile, volume with smart money concepts, Fibonacci retracement and risk psychology for experienced forex traders. Taught in Dubai, UAE, and online across the UAE, as a group class with live trading sessions.",
      url: coursesPage,
      topics: advancedTopics,
      instanceName: "Group cohort",
    }),
    privateCourse(),
  ];
  // A @graph, not an ItemList. Wrapping these courses in ListItem.item put
  // three fragment @id values where Google's breadcrumb report reads id.
  return {
    "@context": "https://schema.org",
    "@graph": courses,
  };
}

export function videoObjectGraph(videos, channel = EQUITY_GLOBAL) {
  return {
    "@context": "https://schema.org",
    "@graph": videos.map((video) => ({
      "@type": "VideoObject",
      name: video.title,
      description: video.description,
      thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      uploadDate: video.uploadDate,
      embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
      publisher: {
        "@type": "Organization",
        name: channel.name,
        url: channel.url,
      },
    })),
  };
}
