import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import BookingSwitch from "../components/BookingSwitch";
import MentorTrust from "../components/MentorTrust";
import FaqList from "../components/FaqList";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../lib/schema";
import { closingFaq } from "../lib/closingFaq";
import { whatsappHref } from "../lib/whatsapp";

const path = "/book-meeting";
const title = "Book a 1-on-1 Google Meet with Gopi Chandran";
const description =
  "Request a free 1-on-1 Google Meet with mentor Gopi Chandran. Chat on WhatsApp +971 55 904 7030 first. Gopi sends the Meet link himself after you confirm genuine interest. Courses from AED 2,000.";

export const metadata = pageMetadata({
  title: "Book a Google Meet with Mentor | Equity Fin Academy Dubai",
  description,
  keywords:
    "book forex mentor Dubai, Google Meet forex mentor, free 1-on-1 forex call Dubai, Gopi Chandran meeting, forex academy Dubai booking",
  path,
});

export default function BookMeetingPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: title, description, path })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a Google Meet", path },
        ])}
      />
      <JsonLd data={faqPageSchema(closingFaq)} />
      <Header active="book-meeting" />
      <main>
        <section className="tight page-intro">
          <div className="container offer-grid">
            <div>
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span className="sep">/</span>
                <span className="current">Book a Google Meet</span>
              </nav>
              <span className="eyebrow">FREE 1-ON-1 · DUBAI, UAE</span>
              <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", maxWidth: "18ch" }}>
                Book a 1-on-1 Google Meet with Gopi Chandran
              </h1>
              <p style={{ maxWidth: "52ch", marginTop: 18 }}>
                Choose Google Meet or a private in-person hour in Dubai. Name, WhatsApp number, a day, and a Dubai time
                slot. Chat on WhatsApp +971 55 904 7030 and confirm genuine interest. Gopi Chandran then sends the Google
                Meet link himself on WhatsApp. This website does not generate or display a Meet link.
              </p>
              <MentorTrust />
              <p style={{ marginTop: 18 }}>
                Prefer to write first?{" "}
                <a
                  href={whatsappHref("Hi Gopi, I would like to book a free 1-on-1 Google Meet.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp +971 55 904 7030
                </a>
                .
              </p>
            </div>
            <div className="info-card offer-card">
              <BookingSwitch id="book-meeting" defaultOffer="meet" showTrust={false} />
            </div>
          </div>
        </section>
        <section className="tight">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">BEFORE YOU BOOK</span>
              <h2>Questions that usually come first</h2>
            </div>
            <FaqList items={closingFaq} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
