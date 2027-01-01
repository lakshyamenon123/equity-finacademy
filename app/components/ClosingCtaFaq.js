import Link from "next/link";
import FaqList from "./FaqList";
import OpenChatLink from "./OpenChatLink";
import { closingFaq } from "../lib/closingFaq";

export default function ClosingCtaFaq({ heading = "Ask about the next class." }) {
  return (
    <section className="tight">
      <div className="container closing-cta-grid">
        <div className="cta-banner reveal">
          <div>
            <h2>{heading}</h2>
            <p>
              Book a free 1-to-1 meeting with mentor Gopi Chandran, or a free demo class. Training starts from AED 2,000.
              Chat on WhatsApp +971 55 904 7030. If the meeting is online, Gopi sends the Meet link himself after you
              confirm genuine interest.
            </p>
          </div>
          <div className="cta-row">
            <Link href="/book-meeting" className="btn btn-light">
              Book a 1-to-1 meeting with the mentor
            </Link>
            <Link href="/free-demo" className="btn btn-light">
              Free demo class
            </Link>
            <a href="https://wa.me/971559047030" className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <OpenChatLink className="btn btn-ghost">Enquire</OpenChatLink>
          </div>
        </div>
        <div className="closing-faq">
          <span className="eyebrow">BEFORE YOU BOOK</span>
          <h2>Questions that usually come first</h2>
          <FaqList items={closingFaq} />
        </div>
      </div>
    </section>
  );
}
