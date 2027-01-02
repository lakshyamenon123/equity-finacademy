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
const title = "Book a 1-to-1 Meeting with Mentor Gopi Chandran";
const description =
  "Book a free 1-to-1 meeting with mentor Gopi Chandran. Send the form, then chat on WhatsApp +971 55 904 7030. If the meeting is online, Gopi sends the Meet link himself. Courses from AED 2,000.";

export const metadata = pageMetadata({
  title: "Book a 1-to-1 Meeting with the Mentor | Equity Fin Academy Dubai",
  description,
  keywords:
    "book forex mentor Dubai, 1-to-1 forex meeting Dubai, private forex mentor Dubai, Gopi Chandran meeting, forex academy Dubai booking",
  path,
});

export default function BookMeetingPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: title, description, path, dateModified: "2027-01-02" })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a 1-to-1 meeting", path },
        ])}
      />
      <JsonLd data={faqPageSchema(closingFaq)} />
      <Header active="book-meeting" />
      <main>
        <section className="tight page-intro">
          <div className="container offer-grid offer-grid-book">
            <div className="info-card offer-card">
              <BookingSwitch id="book-meeting" defaultOffer="meet" showTrust={false} />
            </div>
            <div className="offer-copy">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span className="sep">/</span>
                <span className="current">Book a 1-to-1 meeting</span>
              </nav>
              <span className="eyebrow">FREE 1-TO-1 · DUBAI, UAE</span>
              <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", maxWidth: "18ch" }}>
                Book a 1-to-1 meeting with the mentor
              </h1>
              <p style={{ maxWidth: "52ch", marginTop: 18 }}>
                Send the form, then chat on WhatsApp. If online, Gopi sends the Meet link himself. This site never shows
                an auto-generated Meet link.
              </p>
              <MentorTrust />
              <p style={{ marginTop: 18 }}>
                Prefer to write first?{" "}
                <a
                  href={whatsappHref(
                    "Hi Gopi, I was on the 1-to-1 mentor meeting page (/book-meeting) and would like to book a 1-to-1 meeting with the mentor."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp +971 55 904 7030
                </a>
                .
              </p>
              <p>
                Private one-to-one mentorship in Dubai is described on{" "}
                <Link href="/private-forex-mentor-dubai">the forex mentor in Dubai page</Link>. The mentor is{" "}
                <Link href="/gopi-chandran">Gopi Chandran</Link>.
              </p>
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
