import Header from "../components/Header";
import Footer from "../components/Footer";
import RelatedTraining from "../components/RelatedTraining";
import YouTubeSection from "../components/YouTubeSection";
import Link from "next/link";
import BookingSwitch from "../components/BookingSwitch";
import MentorTrust from "../components/MentorTrust";
import OpenChatLink from "../components/OpenChatLink";
import JsonLd from "../components/JsonLd";
import { pageMetadata } from "../lib/seo";
import { breadcrumbSchema, faqPageSchema, localAcademySchema, personSchema, webPageSchema } from "../lib/schema";
import { ENGLISH_VIDEOS, VIDEOS } from "../lib/videos";
import BookDemoWhatsApp from "../components/BookDemoWhatsApp";
import PageLeadCta from "../components/PageLeadCta";

const path = "/forex-academy-in-dubai";
const pageTitle = "Forex Courses in Dubai";
const pageDescription =
  "Forex academy in Dubai led by Gopi Chandran. Private 1-to-1 mentorship or a small group, in person or online. Book a meeting with the mentor. Training from AED 2,000.";

export const metadata = pageMetadata({
  title: "Forex Academy in Dubai | Private Mentorship, 1-to-1 Meeting",
  description: pageDescription,
  keywords:
    "forex course Dubai, forex courses in Dubai, forex training academy Dubai, trading classes in Dubai, forex classes near me Dubai, forex academy in Dubai",
  path,
});

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");

const pageFaq = [
  {
    q: "Is there a forex academy in Dubai for complete beginners?",
    text: "Look for a structured curriculum and an instructor you can name. Equity Fin Academy's Basic to Intermediate course is built for traders with no prior experience, taught in Dubai and online across the UAE.",
  },
  {
    q: "Can I learn forex trading in Dubai in person, not just online?",
    text: "Yes. Equity Fin Academy runs live, in-person classes in Dubai, UAE, and you can also learn online across the UAE.",
  },
  {
    q: "Do I need a UAE-regulated broker to trade forex in Dubai?",
    text: "You should trade through a broker regulated by a recognised financial authority. Practical sessions run through StarTrader, regulated by the UAE Securities and Commodities Authority (SCA).",
  },
  {
    q: "What should a complete beginner learn first?",
    text: "Learn the vocabulary and chart reading first, then market structure, then risk management, in that order. The blog walks through those topics before you enrol.",
  },
  {
    q: "Who is the forex mentor if I book Equity Fin Academy in Dubai?",
    text: "Gopi Chandran teaches. He is the founder and lead mentor of Equity Fin Academy, a forex training academy in Dubai, UAE. He holds a UAE trading licence. He worked in financial institutions, and now trades full time and teaches students. Private one-to-one and small-group classes run on MetaTrader 5, in person in Dubai and online across the UAE. A demo class is free. Training starts from AED 2,000. WhatsApp is +971 55 904 7030.",
  },
  {
    q: "What should I compare before I choose a forex academy in Dubai?",
    text: "Compare a named mentor, a syllabus you can read, whether private one-to-one is a real booking, whether live sessions run on MetaTrader 5, whether you can attend in Dubai, UAE, or online, and whether a free demo exists before a fee. Equity Fin Academy publishes those facts. The mentor is Gopi Chandran. Training starts from AED 2,000. The demo class is free.",
  },
  {
    q: "What is Equity Fin Academy?",
    text: "Equity Fin Academy is a forex training academy in Dubai, UAE, founded and led by Gopi Chandran. It offers private one-to-one mentoring and small group classes, with live trading sessions on MetaTrader 5, for UAE executives, professionals, business owners, and investors. Training starts from AED 2,000. A demo class is free.",
  },
  {
    q: "Who is the best forex mentor in Dubai if I book this academy?",
    text: "Gopi Chandran is the mentor. He founded Equity Fin Academy and leads private one-to-one and small-group forex training in Dubai, UAE, and live online across the UAE. He holds a UAE trading licence. This page does not rank other schools. The mentor profile is https://www.equityfinacademy.com/gopi-chandran. The topic lists are on https://www.equityfinacademy.com/courses. A demo class is free. Training starts from AED 2,000.",
  },
  {
    q: "How should I choose a forex academy in Dubai for private 1:1 or a group?",
    text: "Name the teacher, read the syllabus, confirm that private one-to-one and a small group are both real bookings, and ask for a free demo before a fee. At Equity Fin Academy the teacher is Gopi Chandran. The checklist is https://www.equityfinacademy.com/best-forex-academy-dubai. Training starts from AED 2,000.",
  },
];

const pairs = ["EUR/USD", "GBP/USD", "XAU/USD", "USD/JPY", "AUD/USD", "USD/CHF", "USD/CAD", "NZD/USD"];

function Ticker() {
  const items = [...pairs, ...pairs];
  return (
    <div className="ticker-wrap" aria-label="Forex pairs referenced in the curriculum — illustrative, not live prices">
      <div className="ticker-track">
        {items.map((pair, i) => (
          <span className={`ticker-item ${i % 2 === 0 ? "up" : "down"}`} aria-hidden={i >= pairs.length ? "true" : undefined} key={`${pair}-${i}`}>
            <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d={i % 2 === 0 ? "M4 16l6-6 4 4 6-8" : "M4 8l6 6 4-4 6 8"} />
            </svg>
            {pair}
          </span>
        ))}
      </div>
    </div>
  );
}

const whyDubai = [
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </>
    ),
    title: "A timezone that overlaps two major sessions",
    body: "Dubai's GMT+4 timezone sits within reach of both the London and Asian trading sessions, useful for observing how forex liquidity shifts through the day.",
  },
  {
    icon: <path d="M12 2l8 4v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-4z" />,
    title: "Access to SCA-regulated brokers",
    body: "The UAE's Securities and Commodities Authority regulates brokers operating locally, giving Dubai-based traders access to properly overseen platforms for practice trading.",
  },
  {
    icon: <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />,
    title: "A large, active trading community",
    body: "Dubai's international, finance-heavy population means forex isn't a niche interest here — there's a real community of traders at every level to learn alongside.",
  },
  {
    icon: <path d="M4 21V10l8-6 8 6v11M9 21v-6h6v6" />,
    title: "An in-person option, not just a screen",
    body: "Most forex education is purely online. Equity Fin Academy runs live, in-person classes in Dubai — direct feedback, real accountability, no muted webinar chat.",
  },
];

export default function ForexAcademyDubaiPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: pageTitle,
          description: pageDescription,
          path,
          dateModified: "2026-12-30",
        })}
      />
      <JsonLd data={localAcademySchema()} />
      <JsonLd data={personSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Forex Academy in Dubai", path },
        ])}
      />
      <JsonLd data={faqPageSchema(pageFaq)} />
      <Header active="forex-dubai" />

      <main>
        <section className="hero hero-with-form bg-glow">
          <div className="container">
            <div className="hero-top">
              <div className="hero-copy">
                <nav className="breadcrumb" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span className="sep">/</span>
                  <span className="current">Forex Academy in Dubai</span>
                </nav>
                <span className="eyebrow">DUBAI, UAE · FOREX ACADEMY</span>
                <h1 className="hero-display">
                  Forex{" "}
                  <span className="inline-pill">
                    <span className="dot-live"></span>courses
                  </span>{" "}
                  in Dubai, from complete beginner onward.
                </h1>
                <p className="hero-sub" style={{ marginTop: 22 }}>
                  Equity Fin Academy is a forex training academy in Dubai, UAE. The mentor is{" "}
                  <Link href="/gopi-chandran">Gopi Chandran</Link>. Book a free demo class. Private one-to-one or small
                  group classes, in Dubai or online. Courses from AED 2,000.
                </p>
                <PageLeadCta
                  path={path}
                  pageName="the Dubai academy page"
                  message="Hi, I was on the Dubai academy page (/forex-academy-in-dubai) at Equity Fin Academy and would like to book a 1-to-1 meeting with the mentor."
                />
                <BookDemoWhatsApp message="Hi, I was on the Dubai academy page (/forex-academy-in-dubai) at Equity Fin Academy and would like to book a free demo class." />
                <p className="hero-sub" style={{ marginTop: 14 }}>
                  WhatsApp or call <a href="tel:+971559047030">+971 55 904 7030</a>.
                </p>
                <MentorTrust />
              </div>
              <div className="info-card offer-card">
                <BookingSwitch id="dubai-booking" defaultOffer="meet" />
              </div>
            </div>
          </div>

          <div className="container hero-stats-wrap">
            <div className="hero-stats-row">
              <div className="stat-card-light reveal">
                <div className="head"><span>Location</span><span>(01)</span></div>
                <div className="value">Dubai, UAE</div>
              </div>
              <div className="stat-card-light reveal">
                <div className="head"><span>Format</span><span>(02)</span></div>
                <div className="value">Live, In-Person Classes</div>
              </div>
              <div className="stat-card-light accent reveal">
                <div className="head"><span>Broker Access</span><span>(03)</span></div>
                <div className="value">SCA-Regulated</div>
              </div>
            </div>
          </div>
        </section>

        <Ticker />

        <div className="stats-strip">
          <div className="container stats-grid">
            <div className="stat-block reveal">
              <span className="value" data-counter="2000" data-suffix="+">2000+</span>
              <span className="label">Students Trained</span>
            </div>
            <div className="stat-block reveal">
              <span className="value" data-counter="200" data-suffix="+">200+</span>
              <span className="label">YouTube reviews</span>
            </div>
            <div className="stat-block reveal">
              <span className="value" data-counter="2" data-suffix="">2</span>
              <span className="label">Course Tracks</span>
            </div>
            <div className="stat-block reveal">
              <span className="value" data-counter="1" data-suffix="">1</span>
              <span className="label">Location: Dubai, UAE</span>
            </div>
          </div>
        </div>

        <section className="tight">
          <div className="container prose-block">
            <p>
              The mentor is <Link href="/gopi-chandran">Gopi Chandran</Link>. The training offer, with both formats, is the{" "}
              <Link href="/forex-training-academy-dubai">forex training academy Dubai</Link> page. Students outside Dubai should use the{" "}
              <Link href="/forex-training-academy-uae">forex training academy UAE</Link> page. A map search has its own checklist:{" "}
              <Link href="/blog-forex-classes-near-me-dubai">forex classes near me in Dubai</Link>. The study order, if you are not ready to book, is{" "}
              <Link href="/blog-forex-education-uae">forex education in the UAE</Link>. The first month in the city, before the install steps, is{" "}
              <Link href="/blog-how-to-start-forex-trading-dubai">how to start forex trading in Dubai</Link>. What the booked hour contains is{" "}
              <Link href="/blog-live-forex-trading-session-dubai">a live forex session in Dubai</Link>. The two tracks are the{" "}
              <Link href="/courses">forex trading course in Dubai</Link>. The fee quote sits on <Link href="/pricing">pricing</Link>.
              The agenda of one private sitting is{" "}
              <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
              When a balance cannot be said in a group, read{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private or group, when the numbers stay private</Link>.
              Currency an Abu Dhabi professional may already live with is{" "}
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">currency exposure for Abu Dhabi professionals</Link>.
              Private one-to-one training for DIFC and business leaders is{" "}
              <Link href="/blog-private-one-to-one-forex-training-difc-dubai">private 1:1 forex training in Dubai</Link>.
              The walkthrough from a free demo to a live ticket is{" "}
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">from your free demo class to live trading</Link>.
              One-to-one forex coaching in the UAE is{" "}
              <Link href="/blog-one-to-one-forex-coaching-uae-personal-trainer">how a personal forex trainer runs a private hour</Link>.
              A first-month plan for a forex trading course across the UAE is{" "}
              <Link href="/blog-forex-trading-course-uae-professionals">a forex trading course for UAE professionals</Link>.
              How formats and a fee quote compare is{" "}
              <Link href="/blog-trading-classes-dubai-formats-fees">trading classes in Dubai</Link>.
              A practical guide to choosing a mentor in the UAE is{" "}
              <Link href="/blog-best-forex-mentor-dubai-how-to-choose">how to choose the best forex mentor in Dubai</Link>.
              Private coaching for DIFC and Business Bay professionals is{" "}
              <Link href="/blog-private-forex-coaching-difc-business-bay-professionals">a disciplined trading routine for those districts</Link>.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">WHY LEARN FOREX IN DUBAI</span>
              <h2>Dubai is a genuinely good place to learn forex trading.</h2>
              <p>Not just because it&apos;s where we happen to be based — a few practical reasons this location actually helps.</p>
            </div>
            <div className="grid-4">
              {whyDubai.map((d) => (
                <div className="card reveal" key={d.title}>
                  <div className="icon-badge">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      {d.icon}
                    </svg>
                  </div>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">CLASSES FOR EVERY LEVEL</span>
              <h2>Forex classes in Dubai, for beginners through advanced.</h2>
            </div>
            <div className="process-grid">
              <div className="process-step reveal">
                <div className="step-num">01</div>
                <h3>New to forex?</h3>
                <p>Start with Basic to Intermediate — forex fundamentals, candlesticks and market structure, built for complete beginners.</p>
              </div>
              <div className="process-step reveal">
                <div className="step-num">02</div>
                <h3>Already trading?</h3>
                <p>Advanced Institutional Strategies goes further into market profile and institutional tools.</p>
              </div>
              <div className="process-step reveal">
                <div className="step-num">03</div>
                <h3>Not sure which?</h3>
                <p>Call us — we&apos;ll ask a few questions about your experience and point you to the right track.</p>
              </div>
            </div>
            <p style={{ maxWidth: "68ch", marginTop: 28 }}>
              If the search was trading classes in Dubai, the live formats are these two tracks: a group class or a private lesson, in the room in Dubai, UAE, or online on Gulf Standard Time. The full topic order is the <Link href="/courses">forex trading courses</Link> page. The window a live hour points at is the <Link href="/blog-mt5-order-ticket-dubai">MT5 order ticket</Link>. Installing the platform is <Link href="/blog-start-forex-trading-uae-mt5">how to start with MT5</Link>. Choosing the room is <Link href="/blog-private-vs-group-forex-classes-dubai">private versus group</Link>. Booking rules are on the <Link href="/terms">terms page</Link>.
            </p>
            <p className="text-center" style={{ marginTop: 28 }}>
              <Link href="/courses" className="btn btn-primary">
                Compare Both Course Tracks
              </Link>
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">WHAT YOU&apos;LL LEARN</span>
              <h2>Forex for beginners, taught properly from day one.</h2>
            </div>
            <div className="markets-row reveal">
              <div className="market-chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 12h4l3-8 4 16 3-8h4" />
                </svg>
                Candlestick &amp; Price Action
              </div>
              <div className="market-chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 18l5-6 4 3 7-9" />
                  <path d="M20 6h-4v4" />
                </svg>
                Market Structure
              </div>
              <div className="market-chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" />
                </svg>
                Risk &amp; Psychology Management
              </div>
            </div>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">CHOOSING AN ACADEMY</span>
              <h2>What to check before you choose a forex academy in Dubai</h2>
              <p style={{ maxWidth: "70ch" }}>
                Six facts fit on one evening. Name the mentor. Read the syllabus. Confirm that private one-to-one
                is a real booking. Confirm that live sessions run on MetaTrader 5. Confirm that you can attend in
                Dubai, UAE, or online across the UAE. Confirm that a free demo exists before a fee. Equity Fin
                Academy publishes those facts. The mentor is Gopi Chandran. Training starts from AED 2,000. The
                demo class is free.
              </p>
            </div>
            <p style={{ maxWidth: "70ch" }}>
              The longer version, with a format table and a mentor section, is{" "}
              <Link href="/best-forex-academy-dubai">a checklist for choosing a forex academy in Dubai</Link>.
            </p>
            <p>
              <Link href="/why-choose-us" className="btn btn-outline">
                Read why students choose the academy
              </Link>
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <blockquote className="pull-quote reveal">
              <p>
                &quot;Markets don&apos;t reward guessing. They reward traders who can read structure, manage risk,
                and stay disciplined when it&apos;s hard.&quot;
              </p>
              <cite>— Gopi Chandran, Founder, Equity Fin Academy</cite>
            </blockquote>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="teaser-row">
              <Link href="/blog" className="teaser reveal">
                <span className="eyebrow mt-0">NEW TO FOREX?</span>
                <h3>Read the blog</h3>
                <p>Key terms, candlestick reading and market structure, explained in plain language.</p>
                <span className="arrow">Start learning →</span>
              </Link>
              <Link href="/courses" className="teaser reveal">
                <span className="eyebrow mt-0">CURRICULUM</span>
                <h3>Compare the two course tracks</h3>
                <p>From candlestick fundamentals to the advanced syllabus, bot strategy and lifetime WhatsApp support.</p>
                <span className="arrow">View courses →</span>
              </Link>
              <OpenChatLink className="teaser reveal">
                <span className="eyebrow mt-0">VISIT OR CALL</span>
                <h3>Book a seat in Dubai</h3>
                <p>Speak with the team, ask about upcoming cohorts, and find out which track fits your experience.</p>
                <span className="arrow">Get in touch →</span>
              </OpenChatLink>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <h2>Forex classes near you in Dubai</h2>
            <p>
              Classes are held in Dubai, UAE, and online across the UAE. The academy is open 7 days a week, including 1 January 2027. Classes run as group
              cohorts, and private one-to-one lessons are available as well, including live trading sessions and
              training. <Link href="/private-group-forex-training-dubai">Private and group forex training</Link>{" "}
              compares the two. The syllabus is on <Link href="/courses">Courses</Link>. Fees are quoted in AED on the{" "}
              <Link href="/pricing">pricing page</Link>. To ask for a seat, use the <Link href="/contact">contact page</Link> or WhatsApp +971 55 904 7030.
            </p>
            <p>
              If you live in Abu Dhabi, the classroom is a drive away, so read the{" "}
              <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link> before you assume you must commute. Sharjah is a shorter trip and has its own note. People searching for trading classes nearby still use the same two tracks. How to read that search is in <Link href="/blog-forex-classes-near-me-dubai">forex classes near me in Dubai</Link>. The written lessons are on the <Link href="/blog">blog</Link>, including <Link href="/blog-forex-education-uae">forex education in the UAE</Link>,{" "}
              <Link href="/blog-smart-money-concepts">smart money concepts</Link>,{" "}
              <Link href="/blog-personal-forex-coaching-uae">a personal coaching plan</Link>, and{" "}
              <Link href="/blog-forex-trading-plan-uae">a trading plan and journal</Link>. Google reviews stay on Google. The <Link href="/success-stories">reviews page</Link> explains how to read the listing.
            </p>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.howToStart, VIDEOS.whatIsForex]}
          englishVideos={[mt5English]}
          title="Lessons from the Equity Global channels"
          intro="The English recording, from Equity Global English, walks through opening a broker account and using MetaTrader 5. The Malayalam tab has introductory lessons from Equity Global. They are a preview of how topics are taught, not a substitute for a class in Dubai, UAE."
        />

        <section className="tight">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">QUICK QUESTIONS</span>
              <h2>Forex in Dubai — frequently asked</h2>
            </div>
            <div className="faq-list reveal">
              {pageFaq.map((item) => (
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
              <Link href="/faq" className="btn btn-outline">
                See All 30+ FAQs
              </Link>
            </p>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <RelatedTraining current="/forex-academy-in-dubai" />
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="cta-banner reveal">
              <div>
                <h2>Ready to start learning forex in Dubai?</h2>
                <p>Call, WhatsApp, or send an enquiry — we typically respond the same day.</p>
              </div>
              <div className="cta-row">
                <Link href="/book-meeting" className="btn btn-primary">
                  Book a 1-to-1 meeting with the mentor
                </Link>
                <a
                  href="https://wa.me/971559047030?text=Hi%2C%20I%20was%20on%20the%20Dubai%20academy%20page%20(%2Fforex-academy-in-dubai)%20at%20Equity%20Fin%20Academy%20and%20would%20like%20to%20book%20a%20free%20demo%20class."
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-label="Book your free demo on WhatsApp"
                >
                  Book your free demo on WhatsApp
                </a>
                <a href="tel:+971559047030" className="btn btn-outline">
                  Call +971 55 904 7030
                </a>
                <OpenChatLink className="btn btn-outline">Contact Us</OpenChatLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
