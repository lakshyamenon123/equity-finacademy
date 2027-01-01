export const WHATSAPP_E164 = "971559047030";
export const WHATSAPP_URL = "https://wa.me/971559047030";
export const COURSE_WHATSAPP_TEXT = "Hi, I'm interested in the forex course";
export const STARTRADER_LIVE_URL = "https://www.startrader.ae/live-account/?affid=NzQ1OTI5Mg==";
export const MT5_URL = "https://www.metatrader5.com";

export const SLOW_CHAT_REPLY =
  `I can't get an answer quickly right now. Message us on WhatsApp and we'll help you book a seat: ${WHATSAPP_URL}. You can still type your name and UAE mobile here, and we'll save it.`;

// Literal prefix so the client bundle contains the handoff the forms use.
const WHATSAPP_TEXT_PREFIX = "https://wa.me/971559047030?text=";

export function whatsappHref(text) {
  const message = String(text || "").trim();
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_TEXT_PREFIX}${encodeURIComponent(message.slice(0, 1200))}`;
}

function handoffValue(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.\s]+$/, "");
}

// One sentence per answer the form actually collected. Empty fields are left out.
export function leadHandoffText({ name, phone, interest, choice, time, message } = {}) {
  const parts = ["Hi Gopi, I just booked on equityfinacademy.com."];
  const add = (label, value) => {
    const text = handoffValue(value);
    if (text) parts.push(`${label}: ${text}.`);
  };
  add("Name", name);
  const topic = handoffValue(interest);
  const pick = handoffValue(choice);
  const interested =
    topic && pick && topic.toLowerCase() !== pick.toLowerCase() ? `${topic}, ${pick}` : topic || pick;
  add("Interested in", interested);
  add("Preferred time", time);
  add("Phone", phone);
  add("Message", message);
  return parts.join(" ");
}

export function isMobileLeadHandoff() {
  if (typeof navigator === "undefined") return false;
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "")) return true;
  if (typeof window !== "undefined" && window.matchMedia) return window.matchMedia("(max-width: 860px)").matches;
  return false;
}

// After the lead save attempt. Mobile leaves this page for WhatsApp.
// Desktop tries a new tab; the thank-you button uses the same URL if that is blocked.
export function openLeadWhatsApp(href) {
  if (!href || typeof window === "undefined") return;
  if (isMobileLeadHandoff()) {
    window.location.assign(href);
    return;
  }
  const tab = window.open(href, "_blank", "noopener,noreferrer");
  if (tab) tab.opener = null;
}

const PAGE_LABELS = {
  "/": "the home page",
  "/courses": "the courses page",
  "/contact": "the contact page",
  "/free-demo": "the free demo page",
  "/blog": "the blog",
  "/forex-academy-in-dubai": "the Dubai academy page",
  "/pricing": "the pricing page",
  "/about": "the about page",
  "/faq": "the FAQ",
  "/gopi-chandran": "the mentor page",
  "/book-meeting": "the 1-to-1 mentor meeting page",
  "/private-forex-mentor-dubai": "the private forex mentor Dubai page",
  "/executive-market-briefing": "the Executive Market Briefing page",
  "/private-group-forex-training-dubai": "the private and group classes page",
  "/weekend-forex-classes-dubai": "the weekend classes page",
  "/online-forex-course-uae": "the online course page",
};

export function pageLabel(pathname) {
  const path = String(pathname || "/").split("?")[0] || "/";
  if (PAGE_LABELS[path]) return `${PAGE_LABELS[path]} (${path})`;
  if (path.startsWith("/blog-")) {
    const title = path.slice("/blog-".length).replace(/-/g, " ");
    return `the article ${title} (${path})`;
  }
  const title = path.replace(/^\//, "").replace(/-/g, " ") || "this page";
  return `the ${title} page (${path})`;
}

export function pageWhatsappMessage(pathname) {
  return `Hi, I was on ${pageLabel(pathname)} at Equity Fin Academy and would like to book a 1-to-1 meeting with the mentor.`;
}

export function pageWhatsappHref(pathname) {
  return whatsappHref(pageWhatsappMessage(pathname));
}

export function enquiryText({ name, phone, interest, message }) {
  return [
    "Hello Equity Fin Academy, I would like to enquire about training.",
    name ? `Name: ${name}` : "",
    phone ? `Phone: ${phone}` : "",
    interest ? `Interest: ${interest}` : "",
    message ? message : "",
  ]
    .filter(Boolean)
    .join("\n");
}
