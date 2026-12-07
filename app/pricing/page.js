import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import { ADVANCED_COURSE, BASIC_COURSE, contactCourseHref } from "../lib/courseChoice";
import { pageMetadata } from "../lib/seo";
import { advancedTopics, basicTopics } from "../lib/curriculum";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../lib/schema";

const path = "/pricing";
const pageTitle = "What's Included in Dubai Forex Fees";
const pageDescription =
  "What a Dubai forex course fee includes: group classes, private lessons, and live sessions. The dirham figure is quoted when you enquire.";

export const metadata = pageMetadata({
  title: `${pageTitle} | Equity Fin Academy`,
  description: pageDescription,
  keywords:
    "forex course fees Dubai, forex trading courses in Dubai cost, forex course price AED, trading classes in Dubai fees",
  path,
});

const pricingFaq = [
  {
    q: "Why don't you list a price on the website?",
    text: "Fees can change between cohorts and depend on current enrolment. Rather than publish a number that might be outdated by the time you read it, we quote the current fee in AED when you enquire.",
  },
  {
    q: "Is broker account funding included in the course fee?",
    text: "The course fee covers instruction and practical sessions. Funding your own trading account is separate. We walk through that when you enquire.",
  },
  {
    q: "Do you offer payment plans?",
    text: "Call or message us to discuss what is currently available. Options can vary by cohort.",
  },
  {
    q: "Is there a difference in price between the two tracks?",
    text: "Yes. The Advanced Institutional Strategies track covers more of the curriculum and includes lifetime WhatsApp support, which is reflected in its fee. Call for the current AED quote on both.",
  },
];

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: pageTitle, description: pageDescription, path })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path },
        ])}
      />
      <JsonLd data={faqPageSchema(pricingFaq)} />
      <Header active="pricing" />

      <main>
        <section className="tight bg-glow" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <span className="current">Pricing</span>
            </nav>
            <span className="eyebrow">PRICING</span>
            <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", maxWidth: "20ch" }}>
              What&apos;s included, track by track.
            </h1>
            <p style={{ maxWidth: "60ch", marginTop: 18 }}>
              Course fees are quoted in AED. They vary by cohort and enrolment timing, so we don&apos;t publish a number that goes stale.
              Here&apos;s exactly what each track includes — call or message us for the current dirham figure. Private
              one-to-one lessons, including live trading sessions, are available too. That fee is also quoted when you
              enquire and is not listed here. This URL is the inclusion list. What changes a 2026 quote, track by track, is written on the{" "}
              <Link href="/forex-course-fees-dubai">forex course fees in Dubai</Link> page. That page does not add a price either. The two syllabuses are on{" "}
              <Link href="/courses">forex trading courses in Dubai</Link>. The first month, before you ask for a number, is{" "}
              <Link href="/blog-how-to-start-forex-trading-dubai">how to start forex trading in Dubai</Link>. To ask for the figure, use the <Link href="/contact">contact page</Link> or WhatsApp +971 55 904 7030.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">CHOOSE YOUR TRACK</span>
              <h2>Two tracks, priced by cohort</h2>
            </div>
            <div className="pricing-grid">
              <div className="pricing-card reveal">
                <span className="level">TRACK 01</span>
                <h3>Basic to Intermediate</h3>
                <div className="price-note">Quoted in AED</div>
                <ul>
                  <li><Check />Full Basic to Intermediate curriculum</li>
                  <li><Check />Live instruction in Dubai, UAE</li>
                  <li><Check />Practical sessions on Star Trader (SCA-regulated)</li>
                  <li><Check />Candlestick, market structure &amp; smart money fundamentals</li>
                </ul>
                <Link href={contactCourseHref(BASIC_COURSE)} className="btn btn-outline btn-block">
                  Enquire About Pricing
                </Link>
              </div>

              <div className="pricing-card featured reveal">
                <span className="level">TRACK 02</span>
                <h3>Advanced Institutional Strategies</h3>
                <div className="price-note">Quoted in AED</div>
                <ul>
                  <li><Check />Full Advanced Institutional Strategies curriculum</li>
                  <li><Check />Live instruction in Dubai, UAE</li>
                  <li><Check />Practical sessions on Star Trader (SCA-regulated)</li>
                  <li><Check />Market profile, SMC &amp; risk psychology</li>
                  <li><Check />Lifetime support via WhatsApp</li>
                </ul>
                <Link href={contactCourseHref(ADVANCED_COURSE)} className="btn btn-primary btn-block">
                  Enquire About Pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container prose-block">
            <h2>What the quote is paying for</h2>
            <p>
              A fee quoted in AED covers instruction for one track, or a private hour, plus the live trading sessions that belong to that booking. It does not fund a broker account. You open that account yourself. Practical sessions use StarTrader, regulated by the UAE Securities and Commodities Authority, on MetaTrader 5. The two amounts stay separate so a course invoice is not confused with trading capital.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Booking</th>
                    <th>What the AED quote includes</th>
                    <th>Where the list is written</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Basic to Intermediate, group</td>
                    <td>{basicTopics.join(", ")}.</td>
                    <td><Link href="/courses">Course tracks</Link></td>
                  </tr>
                  <tr>
                    <td>Advanced Institutional Strategies, group</td>
                    <td>{advancedTopics.join(", ")}. Lifetime WhatsApp with the instructor is the last line, and it is not added to the beginner seat.</td>
                    <td><Link href="/courses">Course tracks</Link></td>
                  </tr>
                  <tr>
                    <td>Private one-to-one</td>
                    <td>Your chart, your questions, and live trading sessions. The length and the track change the quote. There is no hourly rate printed here.</td>
                    <td><Link href="/private-group-forex-training-dubai">Private and group training</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              What changes the number between cohorts is written on the <Link href="/forex-course-fees-dubai">forex course fees in Dubai</Link> page. That page still does not print a dirham figure. Students comparing schools can use the <Link href="/why-choose-us">enrolment checklist</Link> before they ask. Google comments stay on Google. The <Link href="/success-stories">reviews page</Link> explains how to read the 5.0 listing and does not invent quotes.
            </p>
            <h2>How to ask so the reply can name a figure</h2>
            <p>
              Send four facts: the track, group or private, Dubai or online, and the hours you can keep on Gulf Standard Time. The <Link href="/contact">contact page</Link> is the form, the phone number, and WhatsApp +971 55 904 7030. A message that only says &quot;price&quot; gets a question back, because the figure depends on those facts.
            </p>
            <ul className="guide-list">
              <li>In Dubai, in the room: name the track and whether you want the group cohort or a private hour.</li>
              <li>In Abu Dhabi: the same syllabus is online on Gulf Standard Time, or you can travel to the classroom in Dubai. The choice is on the <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link>.</li>
              <li>If the topic you want is an order block or a liquidity sweep, read <Link href="/blog-smart-money-concepts">smart money concepts</Link> first so you name the advanced track on purpose.</li>
              <li>Study notes, including the first month before you ask for a number, are on the <Link href="/blog">blog</Link>.</li>
            </ul>
            <p>
              The school pages, if you are still choosing the format, are the <Link href="/forex-training-academy-dubai">forex training academy in Dubai</Link> and the <Link href="/forex-training-academy-uae">forex training academy in the UAE</Link>. What the live hour itself contains, once the seat is booked, is <Link href="/blog-live-forex-trading-session-dubai">a live forex session in Dubai</Link>.
            </p>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">PRICING FAQS</span>
              <h2>Common questions about fees</h2>
            </div>
            <div className="faq-list reveal">
              {pricingFaq.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <span className="plus">+</span>
                  </summary>
                  <p>{item.text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="cta-banner reveal">
              <div>
                <h2>Get current pricing for your track.</h2>
                <p>Call, WhatsApp, or send an enquiry — we typically respond the same day.</p>
              </div>
              <a href="tel:+971559047030" className="btn btn-primary">
                Call +971 55 904 7030
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
