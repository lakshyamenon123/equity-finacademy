import Link from "next/link";
import { whatsappHref } from "../lib/whatsapp";

export default function PostCta({ path = "/blog", placement = "end" }) {
  const href = whatsappHref(
    `Hi, I was reading ${path} on Equity Fin Academy and would like to book a 1-to-1 meeting with the mentor.`
  );
  const mid = placement === "mid";
  const mentorIntent = /mentor|mentorship|one-to-one|private-forex/.test(path);
  return (
    <aside className={mid ? "post-cta post-cta-mid" : "post-cta"} aria-label="Book a 1-to-1 meeting with the mentor">
      <p className="post-cta-kicker">Private 1-to-1 meeting</p>
      <h2>{mid ? "Speak privately with the mentor" : "Book a 1-to-1 meeting with the mentor"}</h2>
      <p>
        Private one-to-one or a small group, in Dubai or online. Courses from AED 2,000. Book a 1-to-1 meeting with the
        mentor, a free demo class, or chat on WhatsApp.
        {mentorIntent ? (
          <>
            {" "}
            The mentor page is the{" "}
            <Link href="/private-forex-mentor-dubai">private forex mentor in Dubai</Link>.
          </>
        ) : null}
      </p>
      <div className="cta-row">
        <Link href="/book-meeting" className="btn btn-primary">
          Book a 1-to-1 meeting with the mentor
        </Link>
        <Link href="/free-demo" className="btn btn-outline">
          Book a free demo class
        </Link>
        <a className="btn btn-outline" href={href} target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp
        </a>
      </div>
      <p className="post-cta-related">
        Related:{" "}
        {mentorIntent ? (
          <Link href="/private-forex-mentor-dubai">private forex mentor in Dubai</Link>
        ) : (
          <Link href="/courses">forex course and forex classes in Dubai</Link>
        )}
        {" · "}
        <Link href="/">Equity Fin Academy</Link>
      </p>
    </aside>
  );
}
