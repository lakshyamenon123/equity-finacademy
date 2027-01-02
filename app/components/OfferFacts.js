import { whatsappHref } from "../lib/whatsapp";
import MentorMeetingCta from "./MentorMeetingCta";

export default function OfferFacts({ kind = "course", path, whatsappMessage }) {
  const isCourse = kind === "course";
  const message =
    whatsappMessage ||
    (isCourse
      ? `Hi, I was on the courses page (${path}) at Equity Fin Academy and would like to book a forex class.`
      : `Hi Gopi, I was on the private forex mentor Dubai page (${path}) and would like to book a 1-to-1 meeting with the mentor.`);

  return (
    <aside className="offer-facts" aria-label={isCourse ? "Course summary" : "Mentorship summary"}>
      <h2>{isCourse ? "Forex course at a glance" : "Private mentorship at a glance"}</h2>
      <ul>
        <li>
          <strong>Syllabus:</strong> Basic to Intermediate (pairs, candles, market structure), then Advanced
          Institutional Strategies (market profile, risk, and psychology).
        </li>
        <li>
          <strong>Format:</strong> Private one-to-one or a small group.
        </li>
        <li>
          <strong>Where:</strong> In person in Dubai, UAE, or online across the UAE.
        </li>
        <li>
          <strong>Schedule:</strong> Flexible hours, 7 days a week.
        </li>
        {isCourse ? (
          <li>
            <strong>Fee:</strong> From AED 2,000.
          </li>
        ) : null}
      </ul>
      <div className="cta-row">
        <a className="btn btn-primary" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
          WhatsApp +971 55 904 7030
        </a>
        <MentorMeetingCta className="btn btn-outline" />
      </div>
    </aside>
  );
}
