import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import DemoEnquiry from "../components/DemoEnquiry";
import RelatedTraining from "../components/RelatedTraining";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../lib/schema";
import { whatsappHref } from "../lib/whatsapp";

const path = "/free-demo";
const title = "Book a Free Demo Forex Class in Dubai";
const description =
  "Book a free demo forex class with Gopi Chandran in Dubai or online. Weekday evening or Saturday, private or small group. Confirm on WhatsApp.";

export const metadata = pageMetadata({
  title: "Free Demo Forex Class in Dubai | Equity Fin Academy",
  description,
  keywords:
    "free demo forex class Dubai, free forex class UAE, private forex lesson Dubai, forex training Dubai demo, forex course Dubai trial class",
  path,
});

const faq = [
  {
    q: "What happens in the free demo class?",
    text: "You see how Gopi Chandran teaches: one live chart, how a level is marked, and how a trade idea is planned before an order is placed. You can ask about the private one-to-one and small-group formats and the fee in AED.",
  },
  {
    q: "Is the demo in person or online?",
    text: "Either. Demos run in person in Dubai, UAE, or online on Gulf Standard Time. Say which you prefer in the WhatsApp message.",
  },
  {
    q: "What if none of the slots suit my week?",
    text: "Pick the closest slot and write the hour you can keep in the WhatsApp message, or message +971 55 904 7030 directly. Private demos can be arranged around a working week.",
  },
  {
    q: "Do I need a trading account first?",
    text: "No. A laptop or phone with MetaTrader 5 installed helps, but the demo works without an account.",
  },
];

export default function FreeDemoPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: title, description, path })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Free Demo Class", path },
        ])}
      />
      <JsonLd data={faqPageSchema(faq)} />
      <Header active="free-demo" />

      <main>
        <section className="tight bg-glow" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="container offer-grid">
            <div>
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span className="sep">/</span>
                <span className="current">Free Demo Class</span>
              </nav>
              <span className="eyebrow">FREE DEMO CLASS</span>
              <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,2.8rem)", maxWidth: "20ch" }}>
                Book a free demo forex class in Dubai.
              </h1>
              <p style={{ maxWidth: "58ch", marginTop: 18 }}>
                Leave your name, mobile and a preferred time. Private one-to-one or small group. The academy confirms on
                WhatsApp. The demo is a live look at how Gopi Chandran teaches, in person in Dubai, UAE, or online.
              </p>
              <p style={{ maxWidth: "58ch" }}>
                The demo class is free; full private and group forex training at Equity Fin Academy starts from AED 2,000, with the programme tailored to your experience, schedule and goals.
              </p>
              <ul className="guide-list">
                <li>Weekday evenings, Monday to Thursday, and Saturday, all on Dubai time.</li>
                <li>Private one-to-one for executives and professionals, or a small group.</li>
                <li>One live chart and your questions about the tracks and fees in AED.</li>
              </ul>
              <p>
                Prefer to message first?{" "}
                <a href={whatsappHref("Hi Gopi, I would like a free demo class.")} target="_blank" rel="noopener noreferrer">
                  WhatsApp +971 55 904 7030
                </a>
                .
              </p>
            </div>
            <div className="info-card offer-card">
              <h2 style={{ fontSize: "1.3rem", marginTop: 0 }}>Request a free demo</h2>
              <DemoEnquiry id="free-demo-form" />
            </div>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">QUESTIONS</span>
              <h2>Before you book</h2>
            </div>
            <div className="faq-list">
              {faq.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <span className="plus">+</span>
                  </summary>
                  <p>{item.text}</p>
                </details>
              ))}
            </div>
            <p style={{ marginTop: 24 }}>
              Compare the formats on <Link href="/private-group-forex-training-dubai">private versus group classes</Link>, read the
              tracks on <Link href="/courses">forex courses in Dubai</Link>, or take the free{" "}
              <Link href="/free-trading-plan">executive&apos;s one-page trading plan</Link> first. The next{" "}
              <Link href="/executive-market-briefing">Executive Market Briefing</Link>. The next date is confirmed on WhatsApp. You can also{" "}
              <Link href="/book-meeting">book a 1-to-1 meeting with the mentor</Link>.
            </p>
            <p>
              Before a first sitting, four notes answer the questions that usually come first.{" "}
              <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link> is
              the agenda after you sit down.{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">
                Private or group, when the numbers stay private
              </Link>{" "}
              is the room if a balance cannot be said aloud.{" "}
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">
                Currency exposure for Abu Dhabi professionals
              </Link>{" "}
              separates money you already live with from a learning account.{" "}
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">
                From your free demo class to live trading
              </Link>{" "}
              is the path after this demo. Private one-to-one mentorship is{" "}
              <Link href="/private-forex-mentor-dubai">the private forex mentor page</Link>.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <RelatedTraining current={path} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
