import { NextResponse } from "next/server";

const CANONICAL_ORIGIN = "https://www.equityfinacademy.com";

// Non-Ads marketing parameters create a second URL for the same document.
// Google reports that URL as an alternate with a canonical. Drop them in
// one 301. Keep Google Ads click identifiers on the URL that renders so
// the Google tag can store the ad click. The canonical tag still points
// at the clean URL. Leave other parameters alone, and never touch /api.
const ADS_CLICK_PARAMS = new Set([
  "gclid",
  "gbraid",
  "wbraid",
  "gad_source",
  "gad_campaignid",
]);

const TRACKING_PARAMS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "fbclid",
  "mc_cid",
  "mc_eid",
  "msclkid",
  "yclid",
  "_ga",
  "_gl",
]);

function canonicalUrl(pathname, params) {
  const url = new URL(pathname || "/", CANONICAL_ORIGIN);
  const rest = params.toString();
  if (rest) url.search = rest;
  return url;
}

function samePathAndQuery(request, url) {
  return (
    url.pathname === request.nextUrl.pathname &&
    url.searchParams.toString() === request.nextUrl.searchParams.toString()
  );
}

function redirectAbsolute(pathname, params, request) {
  const url = canonicalUrl(pathname, params);
  // A 301 to the same path and query loops. "/" is already canonical, so a
  // trailing-slash rule must not send it to itself.
  if (samePathAndQuery(request, url)) return NextResponse.next();
  // Absolute Location. A relative "/" made some crawlers treat the hop as
  // incomplete, and Search Console then listed the tracking URL separately.
  const headers = { Location: url.toString() };
  // Do not set Link here. next.config.js and vercel.json already send one
  // canonical Link on /contact, including on this 301. A second Link header
  // made /contact?course= look like two canonicals for the same redirect.
  return new NextResponse(null, {
    status: 301,
    headers,
  });
}

// Legacy paths that Search Console still requests. Match with or without a
// trailing slash so each URL reaches its canonical page in one 301.
const LEGACY = {
  "/home": "/",
  "/index.html": "/",
  "/index.htm": "/",
  "/index.php": "/",
  "/default.html": "/",
  "/about-us": "/about",
  "/about-us.html": "/about",
  "/aboutus": "/about",
  "/about.html": "/about",
  "/about.php": "/about",
  "/contact-us": "/contact",
  "/contactus": "/contact",
  "/contact.html": "/contact",
  "/contact.php": "/contact",
  "/courses.html": "/courses",
  "/courses.php": "/courses",
  "/pricing.html": "/pricing",
  "/why-choose-us.html": "/why-choose-us",
  "/forex-academy-in-dubai.html": "/forex-academy-in-dubai",
  "/success-stories.html": "/success-stories",
  "/faq.html": "/faq",
  "/blog.html": "/blog",
  "/resources.html": "/blog",
  "/beginners-guide.html": "/blog-forex-course-dubai-beginners",
  "/trading-strategies.html": "/courses",
  "/terms.html": "/terms",
  "/privacy.html": "/privacy",
  "/contact-us.html": "/contact",
  "/mt5-order": "/blog-mt5-order-ticket-dubai",
  "/blog-mt5-order": "/blog-mt5-order-ticket-dubai",
  "/resources": "/blog",
  "/blog-candlestick-patterns.html": "/blog-candlestick-patterns",
  "/blog-common-mistakes.html": "/blog-common-mistakes",
  "/blog-market-structure.html": "/blog-market-structure",
  "/blog-risk-management.html": "/blog-risk-management",
  "/blog-smart-money-concepts.html": "/blog-smart-money-concepts",
  // Old static-site assets and crawler paths that 404. One hop to a live URL.
  "/css/style.css": "/",
  "/js/main.js": "/",
  "/feed": "/blog",
  "/sitemap": "/sitemap.xml",
  // Old static folders. A trailing slash was stripped to /css, /js, or
  // /images, and that URL 404ed. One hop to the homepage, with or without
  // the slash. /css/style.css and /js/main.js stay on their own keys.
  "/css": "/",
  "/js": "/",
  "/images": "/",
  // Near-duplicate class notes. One hop to the page that owns the question.
  "/blog-private-forex-mentorship-jumeirah-dubai-hills": "/blog-premium-forex-programme-dubai",
  "/blog/private-forex-mentorship-jumeirah-dubai-hills": "/blog-premium-forex-programme-dubai",
  "/blog-vip-forex-mentorship-downtown-dubai-marina": "/blog-executive-forex-study-schedule-dubai",
  "/blog/vip-forex-mentorship-downtown-dubai-marina": "/blog-executive-forex-study-schedule-dubai",
  // Old short paths that 404. One hop to the live page. A trailing slash is
  // stripped before this lookup, so /blog/forex/ does not stop at /blog/forex.
  "/blog/forex": "/blog",
  "/forex-course": "/courses",
  "/forex-training": "/forex-training-academy-dubai",
  "/book-mentor": "/book-meeting",
};

// Live paths, including public files. A different case, a .html copy, or a
// /blog/slug form of a /blog-slug post redirects here in the same hop as a
// trailing slash. Keep this list aligned with app routes when a page is added.
const PAGES = new Set([
  "/",
  "/about",
  "/apple-touch-icon.png",
  "/best-forex-academy-dubai",
  "/best-forex-course-dubai",
  "/blog",
  "/blog-best-forex-academy-dubai-executive-checklist",
  "/blog-best-forex-academy-dubai-verification-checklist",
  "/blog-best-forex-institute-dubai",
  "/blog-best-forex-mentor-dubai-executives",
  "/blog-best-forex-mentor-dubai-gopi-chandran-mentorship-guide",
  "/blog-forex-mentorship-dubai-traders-already-live-mt5",
  "/blog-executive-forex-course-dubai-private-syllabus",
  "/blog-investing-classes-dubai-professionals",
  "/blog-january-2027-first-forex-class-dubai",
  "/blog-best-forex-mentor-dubai-how-to-choose",
  "/blog-best-forex-training-academy-uae-executive-guide",
  "/blog-best-forex-training-academy-uae-investors",
  "/blog-executive-forex-course-dubai-2027-guide",
  "/blog-executive-private-forex-mentorship-dubai-uae",
  "/blog-forex-course-dubai-free-demo-to-live-trading",
  "/blog-forex-course-fees-dubai-private-vs-group",
  "/blog-private-forex-classes-dubai-busy-business-owners",
  "/blog-private-forex-coaching-difc-business-bay-professionals",
  "/blog-private-one-to-one-forex-training-difc-dubai",
  "/blog-best-forex-trading-academy-uae-investors",
  "/blog-best-forex-trading-course-abu-dhabi",
  "/blog-crop-forex-chart-before-mentor-dubai",
  "/blog-primary-and-fallback-forex-hour-dubai",
  "/blog-after-private-forex-lesson-dubai",
  "/blog-compare-one-to-one-forex-mentors-dubai",
  "/blog-forex-course-lump-sum-business-owners-dubai",
  "/blog-one-to-one-forex-mentor-review-results-abu-dhabi-difc",
  "/blog-confirm-private-forex-hour-day-before-dubai",
  "/blog-week-after-first-private-forex-hour-dubai",
  "/blog-forex-course-stocks-property-investors-dubai",
  "/blog-forex-mentorship-self-directed-investors-dubai",
  "/blog-vip-one-to-one-forex-programme-dubai",
  "/blog-candlestick-patterns",
  "/blog-choose-forex-academy-uae",
  "/blog-choose-forex-mentor-dubai",
  "/blog-choose-forex-mentor-gold-xauusd-dubai",
  "/blog-common-mistakes",
  "/blog-currency-exposure-abu-dhabi-professionals",
  "/blog-currency-pairs-uae",
  "/blog-december-close-private-forex-practice-dubai",
  "/blog-demo-vs-live-mt5-uae",
  "/blog-evaluate-forex-mentor-teaching-uae",
  "/blog-evaluate-private-forex-mentor-dubai",
  "/blog-executive-forex-coaching-business-bay-downtown-dubai",
  "/blog-evening-group-forex-classes-dubai",
  "/blog-executive-forex-coaching-dubai",
  "/blog-first-private-forex-lesson-dubai",
  "/blog-forex-broker-due-diligence-uae",
  "/blog-forex-chart-timeframes-dubai",
  "/blog-forex-classes-ajman-ras-al-khaimah",
  "/blog-forex-classes-near-me-dubai",
  "/blog-forex-classes-palm-emirates-hills-business-bay",
  "/blog-forex-classes-working-professionals-dubai",
  "/blog-forex-coaching-entrepreneurs-flexible-week",
  "/blog-forex-course-beginners-first-90-days-dubai",
  "/blog-forex-course-dubai-beginners",
  "/blog-forex-economic-calendar-dubai",
  "/blog-forex-news-day-private-hour-dubai",
  "/blog-forex-study-note-spouse-cfo-dubai",
  "/blog-executive-forex-study-schedule-dubai",
  "/blog-forex-education-senior-executives-dubai",
  "/blog-forex-education-uae",
  "/blog-forex-expats-uae-residency-banking",
  "/blog-forex-leverage-margin-mt5-uae",
  "/blog-forex-market-hours-dubai",
  "/blog-forex-mentorship-difc-professionals",
  "/blog-forex-mentorship-vs-self-study-dubai",
  "/blog-forex-performance-review-dubai",
  "/blog-forex-portfolio-diversification-uae",
  "/blog-forex-risk-framework-business-owners-dubai",
  "/blog-forex-position-sizing-high-capital-uae",
  "/blog-forex-spreads-swaps-pip-value-uae",
  "/blog-forex-tax-record-keeping-uae",
  "/blog-forex-trading-business-owners-uae",
  "/blog-forex-trading-courses-dubai",
  "/blog-forex-trading-plan-uae",
  "/blog-forex-training-doctors-engineers-bankers-uae",
  "/blog-forex-training-family-office-abu-dhabi",
  "/blog-gold-xauusd-course-dubai",
  "/blog-group-forex-classes-friends-dubai",
  "/blog-group-or-private-forex-question-dubai",
  "/blog-how-to-start-forex-trading-dubai",
  "/blog-investing-classes-near-me-dubai",
  "/blog-live-forex-trading-session-dubai",
  "/blog-market-structure",
  "/blog-mt5-order-ticket-dubai",
  "/blog-one-symbol-private-forex-hour-dubai",
  "/blog-pause-personal-forex-coaching-uae",
  "/blog-one-to-one-forex-classes-dubai",
  "/blog-personal-capital-map-before-forex-dubai",
  "/blog-personal-finance-classes-near-me-dubai",
  "/blog-personal-forex-coaching-uae",
  "/blog-premium-executive-forex-mentorship-dubai",
  "/blog-prepare-executive-market-briefing-dubai",
  "/blog-prepare-group-forex-class-dubai",
  "/blog-private-and-group-forex-classes-dubai",
  "/blog-private-executive-forex-mentorship-diary-dubai",
  "/blog-private-forex-hour-room-difc-marina-palm",
  "/blog-private-forex-hour-two-decision-makers-dubai",
  "/blog-private-forex-mentorship-abu-dhabi",
  "/blog-private-forex-mentorship-hour-dubai",
  "/blog-q1-2027-forex-learning-roadmap-dubai-executives",
  "/blog-premium-forex-programme-dubai",
  "/blog-private-one-to-one-forex-training-dubai",
  "/blog-private-forex-routine-travel-week-dubai",
  "/blog-private-forex-training-dubai-marina-jlt",
  "/blog-private-or-group-when-the-numbers-are-private-dubai",
  "/blog-private-vs-group-forex-classes-dubai",
  "/blog-return-private-forex-mentorship-dubai",
  "/blog-risk-budget-forex-wealth-growth-dubai",
  "/blog-risk-management",
  "/blog-smart-money-concepts",
  "/blog-start-forex-trading-uae-mt5",
  "/blog-stock-market-course-dubai-first-weeks",
  "/blog-stock-trading-classes-near-me-dubai",
  "/blog-support-and-resistance-forex",
  "/blog-trading-classes-dubai-formats-fees",
  "/blog-trading-journal-system-dubai",
  "/contact",
  "/courses",
  "/equiti-for-traders-kuwait-qatar-oman-bahrain",
  "/equiti-gold-trading-kuwait-gcc",
  "/equiti-review-uae-gcc",
  "/equiti-uae-sca-vs-seychelles-account",
  "/how-to-open-equiti-mt5-account",
  "/executive-market-briefing",
  "/faq",
  "/favicon.ico",
  "/forex-academy-in-dubai",
  "/forex-course-abu-dhabi",
  "/forex-course-fees-dubai",
  "/forex-course-sharjah",
  "/forex-mentorship-dubai",
  "/forex-training-academy-dubai",
  "/forex-training-academy-uae",
  "/book-meeting",
  "/free-demo",
  "/free-trading-plan",
  "/free-trading-plan/print",
  "/gopi-chandran",
  "/llms-full.txt",
  "/llms.txt",
  "/89de93f33dde5af128c8b1c1dd0707ba.txt",
  "/mentor.jpg",
  "/og-image.png",
  "/online-forex-course-uae",
  "/pricing",
  "/privacy",
  "/private-group-forex-training-dubai",
  "/robots.txt",
  "/sitemap.xml",
  "/smc-ict-trading-course-dubai",
  "/stock-market-course-dubai",
  "/success-stories",
  "/terms",
  "/weekend-forex-classes-dubai",
  "/why-choose-us",
]);

// One alias, or null when the path is already the live spelling.
function pageAlias(stripped) {
  const lower = stripped.toLowerCase();
  if (PAGES.has(lower)) return lower === stripped ? null : lower;
  if (lower.endsWith(".html")) {
    const stem = lower.slice(0, -".html".length);
    if (PAGES.has(stem)) return stem;
  }
  if (lower.startsWith("/blog/")) {
    const slug = lower.slice("/blog/".length);
    if (slug && !slug.includes("/")) {
      const flat = `/blog-${slug}`;
      if (PAGES.has(flat)) return flat;
      const asPost = `/${slug}`;
      if (asPost.startsWith("/blog-") && PAGES.has(asPost)) return asPost;
    }
  }
  return null;
}

export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/api")) return NextResponse.next();

  const stripped = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const params = new URLSearchParams(request.nextUrl.searchParams);
  let queryChanged = false;

  // /contact?course=... is an old enquiry URL for this same document. Do not
  // redirect it. Search Console listed those URLs as "Page with redirect" and
  // validation failed while the 301 was in place. The page returns 200. The
  // canonical, in the HTML and the Link header, stays the clean contact URL.
  // The form reads `course` from that query, and from a hash such as
  // #basic-intermediate, so the track can still be preselected. Internal
  // links use the hash. The fragment is not a second crawl URL. A different
  // capitalisation, such as /Contact?course=, still goes to /contact in one
  // hop, and keeps the query so that hop is not a loop.
  const isContact = stripped.toLowerCase() === "/contact";

  for (const key of [...params.keys()]) {
    const lower = key.toLowerCase();
    if (ADS_CLICK_PARAMS.has(lower)) continue;
    if (TRACKING_PARAMS.has(lower)) {
      params.delete(key);
      queryChanged = true;
    }
  }

  // "/" is the canonical homepage, not a trailing-slash URL. With no
  // strippable tracking parameters there is nothing to change, so the
  // request must pass through. Google Ads click identifiers stay on the URL.
  if (pathname === "/" && !queryChanged) return NextResponse.next();

  // Legacy paths are stored in lowercase. /About-Us was still a 404 because the
  // match was case-sensitive, so Google kept a second URL. Look up the lower
  // case form and send that request to the same destination in one 301.
  let destination = LEGACY[stripped] || LEGACY[stripped.toLowerCase()];
  if (!destination && isContact && stripped !== "/contact") destination = "/contact";
  if (!destination) destination = pageAlias(stripped);
  const target = destination || (stripped !== pathname ? stripped : null);
  if (!target && !queryChanged) return NextResponse.next();
  // One absolute 301, including when a trailing slash and a tracking
  // parameter arrive together. A relative Location that keeps the slash
  // would send /blog/ back to /blog/. Remaining query parameters, including
  // Google Ads click identifiers, stay on that hop.
  return redirectAbsolute(target || stripped, params, request);
}

export const config = {
  // Public files stay in the matcher so /sitemap.xml/ and /robots.txt/ can
  // lose the slash in this same function. /_next stays out: those are build
  // assets, not addresses to canonicalise.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
