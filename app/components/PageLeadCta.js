import Link from "next/link";
import { whatsappHref } from "../lib/whatsapp";
import MentorMeetingCta from "./MentorMeetingCta";

export default function PageLeadCta({ path, pageName, message }) {
  const text =
    message ||
    `Hi, I was on ${pageName} (${path}) at Equity Fin Academy and would like to book a 1-to-1 meeting with the mentor.`;
  return (
    <div className="cta-row page-lead-cta" style={{ marginTop: 18 }}>
      <MentorMeetingCta />
      <a
        className="btn btn-outline"
        href={whatsappHref(text)}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-label={`WhatsApp from ${path}`}
      >
        WhatsApp +971 55 904 7030
      </a>
    </div>
  );
}
