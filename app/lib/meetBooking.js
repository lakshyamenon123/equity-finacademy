import { whatsappHref } from "./whatsapp";

export const INTEREST_MEET = "1-to-1 meeting with the mentor";
export const INTEREST_SYLLABUS = "Syllabus Request";

export const MEET_FORMATS = [
  { value: "online", label: "Online meeting" },
  { value: "in-person", label: "Private in-person, Dubai" },
];

export const MEET_SLOTS = [
  { value: "morning", label: "Morning 10 AM–12 PM GST", start: "100000", end: "120000" },
  { value: "afternoon", label: "Afternoon 2 PM–5 PM GST", start: "140000", end: "170000" },
  { value: "evening", label: "Evening 6 PM–9 PM GST", start: "180000", end: "210000" },
];

export const MEET_NOTE =
  "Free, private, no obligation. Send this form, then chat on WhatsApp +971 55 904 7030. Gopi Chandran confirms the time and, if the meeting is online, sends the Google Meet link himself. This website does not generate or display a Meet link.";

function dubaiYmd(offsetDays = 0) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dubai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type) => Number(parts.find((part) => part.type === type)?.value || 0);
  const utc = Date.UTC(get("year"), get("month") - 1, get("day") + offsetDays);
  const date = new Date(utc);
  const iso = date.toISOString().slice(0, 10);
  return { date, iso };
}

export function dubaiDayOptions(count = 7) {
  return Array.from({ length: count }, (_, index) => {
    const { date, iso } = dubaiYmd(index);
    const weekday = date.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" });
    const day = date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
    return {
      iso,
      stamp: iso.replace(/-/g, ""),
      weekday,
      label: `${weekday} ${day}`,
      longLabel: date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }),
    };
  });
}

export function formatLabel(value) {
  return MEET_FORMATS.find((item) => item.value === value)?.label || MEET_FORMATS[0].label;
}

export function slotByValue(value) {
  return MEET_SLOTS.find((item) => item.value === value) || null;
}

export function meetSummary({ format, dayLabel, slotLabel, email, topic, experience, goal }) {
  const parts = [
    INTEREST_MEET,
    `Format: ${formatLabel(format)}`,
    dayLabel ? `Preferred day: ${dayLabel}` : "",
    slotLabel ? `Preferred time: ${slotLabel}` : "",
    email ? `Email: ${email}` : "",
    topic ? `Topic: ${topic}` : "",
    experience ? `Experience: ${experience}` : "",
    goal ? `Goal: ${goal}` : "",
  ].filter(Boolean);
  return parts.join(". ").slice(0, 280);
}

export function meetWhatsappText({ name, dayLabel, slotLabel, format }) {
  const when = [dayLabel, slotLabel].filter(Boolean).join(" ");
  const place = format === "in-person" ? "a private in-person meeting in Dubai" : "an online 1-to-1 meeting";
  return `Hi Gopi, I would like to book a 1-to-1 meeting with the mentor for ${when} Dubai time. Format: ${place}. Name: ${name}. I confirm genuine interest. If the meeting is online, I will wait for you to send the Google Meet link on WhatsApp.`;
}

export function meetWhatsappHref(details) {
  return whatsappHref(meetWhatsappText(details));
}

export function googleCalendarHref({ dayStamp, slot, format }) {
  const chosen = slotByValue(slot) || MEET_SLOTS[0];
  const title = "1-to-1 meeting with Gopi Chandran — Equity Fin Academy";
  const place = format === "in-person" ? "Private in-person meeting, Dubai, UAE" : "Online 1-to-1 meeting";
  const details = [
    `${place} with mentor Gopi Chandran.`,
    "Chat on WhatsApp +971 55 904 7030 and confirm genuine interest. If the meeting is online, Gopi Chandran then sends the Google Meet link himself on WhatsApp.",
    "This website does not generate or display a Meet link.",
    "Free, private, no obligation.",
  ].join(" ");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${dayStamp}T${chosen.start}/${dayStamp}T${chosen.end}`,
    ctz: "Asia/Dubai",
    details,
    location: format === "in-person" ? "Dubai, UAE" : "WhatsApp +971 55 904 7030",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function syllabusWhatsappHref(name) {
  const who = String(name || "").trim();
  const prefix = who ? `Hi, this is ${who}. ` : "Hi, ";
  return whatsappHref(`${prefix}please send me the Equity Fin Academy course syllabus (fees from AED 2,000)`);
}

export function pathWhatsappHref({ experience, format, goal }) {
  return whatsappHref(
    [
      "Hi Gopi, I used Find Your Trading Path on equityfinacademy.com.",
      experience ? `Experience: ${experience}.` : "",
      format ? `Preferred format: ${format}.` : "",
      goal ? `Goal: ${goal}.` : "",
      "Please send the Equity Fin Academy course syllabus (fees from AED 2,000).",
    ]
      .filter(Boolean)
      .join(" ")
  );
}

export function meetPageHref({ format, experience, goal } = {}) {
  const params = new URLSearchParams();
  if (format) params.set("format", format);
  if (experience) params.set("experience", experience);
  if (goal) params.set("goal", goal);
  const query = params.toString();
  return query ? `/book-meeting?${query}` : "/book-meeting";
}
