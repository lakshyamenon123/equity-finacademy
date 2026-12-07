// Course ids used by old /contact?course= enquiry URLs. The contact form
// still reads them, and it also reads the same id from a hash. Internal
// links use the hash so the crawl URL stays /contact, with no query string.
export const BASIC_COURSE = "basic-intermediate";
export const ADVANCED_COURSE = "advanced-institutional";

export const COURSE_CHOICES = [
  { id: BASIC_COURSE, label: "Basic to Intermediate" },
  { id: ADVANCED_COURSE, label: "Advanced Institutional Strategies" },
];

export function contactCourseHref(id) {
  return `/contact#${id}`;
}

export function courseLabel(id) {
  return COURSE_CHOICES.find((item) => item.id === id)?.label || "";
}

export function readCourseChoice() {
  if (typeof window === "undefined") return "";
  const fromQuery = new URLSearchParams(window.location.search).get("course") || "";
  if (courseLabel(fromQuery)) return fromQuery;
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  if (courseLabel(hash)) return hash;
  return "";
}
