import Header from "./components/Header";
import Footer from "./components/Footer";
import JsonLd from "./components/JsonLd";
import YouTubeSection from "./components/YouTubeSection";
import BookingSwitch from "./components/BookingSwitch";
import MentorTrust from "./components/MentorTrust";
import TradingPathGuide from "./components/TradingPathGuide";
import SyllabusRequest from "./components/SyllabusRequest";
import ClosingCtaFaq from "./components/ClosingCtaFaq";
import Link from "next/link";
import OpenChatLink from "./components/OpenChatLink";
import { pageMetadata } from "./lib/seo";
import FaqList from "./components/FaqList";
import { faqPageSchema, organizationSchema, personSchema, webPageSchema } from "./lib/schema";
import { homeFaq } from "./lib/homeFaq";
import { SITE } from "./lib/site";
import { VIDEOS } from "./lib/videos";
import EquitiCta from "./components/EquitiCta";
import BookDemoWhatsApp from "./components/BookDemoWhatsApp";
import MentorMeetingCta from "./components/MentorMeetingCta";

export const metadata = pageMetadata({
  title: "Forex Academy Dubai | Equity Fin Academy",
  description:
    "Equity Fin Academy is a forex academy in Dubai, UAE, led by mentor Gopi Chandran. Private 1-to-1 mentorship and group classes. Book a meeting or a free demo.",
  keywords:
    "forex academy Dubai, Equity Fin Academy, forex academy in Dubai, forex training academy Dubai, forex education UAE",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <head>
        <link rel="canonical" href={`${SITE.url}/`} />
        <link rel="alternate" hrefLang="en-AE" href={`${SITE.url}/`} />
        <link rel="alternate" hrefLang="x-default" href={`${SITE.url}/`} />
        <meta property="og:url" content={`${SITE.url}/`} />
      </head>
      <JsonLd
        data={webPageSchema({
          name: "Forex Academy Dubai | Equity Fin Academy",
          description:
            "Equity Fin Academy is a forex academy in Dubai, UAE, founded and led by Gopi Chandran. Private one-to-one and group classes. Training from AED 2,000.",
          path: "/",
          dateModified: "2027-01-01",
        })}
      />
      <JsonLd data={organizationSchema()} />
      <JsonLd data={personSchema()} />
      <JsonLd data={faqPageSchema(homeFaq)} />
      <Header active="home" />

      <main>
        <section className="hero hero-premium">
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="eyebrow">Private mentorship · Dubai, UAE</span>
              <h1 className="hero-display">Forex Academy in Dubai</h1>
              <p className="hero-sub">
                Book a 1-to-1 meeting with mentor Gopi Chandran, or a free demo class. Chat on WhatsApp first. If the
                meeting is online, Gopi sends the Meet link himself after you confirm genuine interest. Private
                one-to-one or small group classes, in Dubai or online. Courses from AED 2,000. The academy is open 7
                days a week, including 1 January 2027.
              </p>
              <p className="hero-sub">
                <Link href="/gopi-chandran">Gopi Chandran</Link> is the founder and lead mentor. WhatsApp or call{" "}
                <a href="tel:+971559047030">+971 55 904 7030</a>.
              </p>
              <BookDemoWhatsApp message="Hi, I was on the Equity Fin Academy home page (/) and would like to book a free demo class for forex trading in Dubai." />
              <div className="cta-row">
                <MentorMeetingCta className="btn btn-light" />
                <Link href="/free-demo" className="btn btn-ghost">
                  Free demo class
                </Link>
              </div>
              <MentorTrust />
            </div>

            <aside className="hero-enquiry" aria-label="Book a 1-to-1 meeting with the mentor or a free demo class">
              <BookingSwitch id="home-booking" defaultOffer="meet" showTrust={false} />
            </aside>
          </div>
        </section>

        <div className="ticker-wrap" aria-label="Forex pairs referenced in the curriculum — illustrative, not live prices">
          <div className="ticker-track">
            {["EUR/USD", "GBP/USD", "XAU/USD", "USD/JPY", "AUD/USD", "USD/CHF", "USD/CAD", "NZD/USD"].map((pair, i) => (
              <span className={`ticker-item ${i % 2 === 0 ? "up" : "down"}`} key={pair}>
                <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d={i % 2 === 0 ? "M4 16l6-6 4 4 6-8" : "M4 8l6 6 4-4 6 8"} />
                </svg>
                {pair}
              </span>
            ))}
            {["EUR/USD", "GBP/USD", "XAU/USD", "USD/JPY", "AUD/USD", "USD/CHF", "USD/CAD", "NZD/USD"].map((pair, i) => (
              <span className={`ticker-item ${i % 2 === 0 ? "up" : "down"}`} aria-hidden="true" key={`dup-${pair}`}>
                <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d={i % 2 === 0 ? "M4 16l6-6 4 4 6-8" : "M4 8l6 6 4-4 6 8"} />
                </svg>
                {pair}
              </span>
            ))}
          </div>
        </div>

        <div className="stats-strip stats-premium">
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
              <span className="label">Market taught: forex</span>
            </div>
          </div>
        </div>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">EQUITY FIN ACADEMY</span>
            <h2>Forex training academy in Dubai and the UAE</h2>
            <p>
              Equity Fin Academy is a forex training academy in Dubai, UAE. The founder and lead mentor is{" "}
              <Link href="/gopi-chandran">Gopi Chandran</Link>. He has financial-institution experience, trades full
              time, and is a UAE-licensed mentor. Students take a forex course in Dubai as a private one-to-one class
              or a small group, in person in Dubai, UAE, or online across the UAE. Training starts from AED 2,000. The
              demo class is free.
            </p>
            <p>
              If you are comparing a forex training academy in Dubai, a forex training academy in the UAE, or a forex
              mentor in Dubai, the teacher here is <Link href="/gopi-chandran">Gopi Chandran</Link>. The two tracks are
              on <Link href="/courses">forex courses in Dubai</Link>. Private and group seats are on{" "}
              <Link href="/private-group-forex-training-dubai">private and group forex classes</Link>. The mentor page
              is <Link href="/private-forex-mentor-dubai">forex mentor in Dubai</Link>. If you are choosing a school,
              start with the <Link href="/best-forex-academy-dubai">best forex academy in Dubai</Link> page.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">HOW YOU CAN TRAIN</span>
              <h2>Private lessons, group classes, and live trading sessions.</h2>
              <p>Choose a format, then ask for the current fee. Prices are quoted when you enquire.</p>
            </div>
            <div className="format-grid">
              <article className="format-card reveal">
                <span className="num">01</span>
                <h3>Private one-to-one</h3>
                <p>A booked lesson with the instructor: your questions, your chart, and live trading sessions.</p>
                <Link href="/private-group-forex-training-dubai">Private training in Dubai →</Link>
              </article>
              <article className="format-card reveal">
                <span className="num">02</span>
                <h3>Group cohorts</h3>
                <p>Basic to Intermediate, or Advanced Institutional Strategies, taught live with a shared syllabus.</p>
                <Link href="/courses">View the two tracks →</Link>
              </article>
              <article className="format-card reveal">
                <span className="num">03</span>
                <h3>Live trading sessions</h3>
                <p>Practical sessions on Star Trader, an SCA-regulated broker, in both private and group classes.</p>
                <Link href="/courses#live-trading">How practical sessions work →</Link>
              </article>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">WHO THE HOUR IS FOR</span>
            <h2>A private hour for people whose week is already full.</h2>
            <p>
              Equity Fin Academy teaches forex in Dubai, UAE, and live online across the UAE. The people who write in are often not looking for a morning classroom. They run a company, sit in DIFC or Business Bay through the afternoon, live in Dubai Marina, Downtown Dubai, or on Palm Jumeirah, or manage their own capital from Abu Dhabi. The course is the same two tracks. What changes is the hour you can keep, and which money is allowed to be used for study.
            </p>
            <p>
              If you already hold capital, start with the boundary, not with a platform tour.{" "}
              <Link href="/blog-forex-training-family-office-abu-dhabi">Forex training for family offices and investors in Abu Dhabi</Link>{" "}
              is how a learning amount stays apart from money that already has a job.{" "}
              <Link href="/blog-forex-risk-framework-business-owners-dubai">A forex risk framework for business owners in Dubai</Link>{" "}
              is the page a founder writes before the chart is discussed: a weekly loss line on the learning balance, and a rule for weeks when the company is tight. The arithmetic for one trade, once that line exists, is{" "}
              <Link href="/blog-risk-management">how much to risk per trade</Link>.
            </p>
            <p>
              If the constraint is the diary, read{" "}
              <Link href="/blog-executive-forex-study-schedule-dubai">how to fit forex learning around a busy executive schedule</Link>.
              It compares a weekend one-to-one review, while the forex market is shut from Saturday morning until Monday morning UAE time, with a weekday evening one-to-one hour after the office. A shared evening cohort is a different booking:{" "}
              <Link href="/blog-evening-group-forex-classes-dubai">evening group classes</Link>. The window that hour will point at, on a demo, is{" "}
              <Link href="/blog-mt5-order-ticket-dubai">the MetaTrader 5 order ticket</Link>.
            </p>
            <p>
              Two files sit beside that hour, and they are not the same file.{" "}
              <Link href="/blog-trading-journal-system-dubai">A trading journal system for busy professionals in Dubai</Link>{" "}
              is the note a short evening can finish.{" "}
              <Link href="/blog-forex-tax-record-keeping-uae">Forex record-keeping habits for UAE traders</Link>{" "}
              is the folder of broker statements you could hand an adviser. The second page is education. It is not tax advice, and neither page picks a trade.               If the private hour has been quiet for weeks,{" "}
              <Link href="/blog-return-private-forex-mentorship-dubai">returning after a gap</Link> is the message to send. If a data release falls on that day,{" "}
              <Link href="/blog-forex-news-day-private-hour-dubai">the news-day hour</Link> keeps the sitting and leaves the ticket alone. If a spouse or CFO will ask what the study is for,{" "}
              <Link href="/blog-forex-study-note-spouse-cfo-dubai">the one-page note</Link> is what you can hand them. If you already watch a currency, gold, and a share,{" "}
              <Link href="/blog-one-symbol-private-forex-hour-dubai">one symbol for the private hour</Link> is how the chart is chosen.
            </p>
            <p>
              The topic order is on <Link href="/courses">the courses page</Link>. A <Link href="/free-demo">free demo class</Link> is how you see the teaching before you choose a track. Private and group training starts from AED 2,000. The fee for your format is quoted when you ask, on <Link href="/contact">the contact page</Link>.
            </p>
            <p>
              If you are comparing academies as an executive, read{" "}
              <Link href="/blog-best-forex-academy-dubai-executive-checklist">an executive checklist for the best forex academy in Dubai</Link>.
              If the question is the fee for a private hour or a group seat, read{" "}
              <Link href="/blog-forex-course-fees-dubai-private-vs-group">forex course fees in Dubai: private 1:1 vs group</Link>.
              If you are still choosing the teacher,{" "}
              <Link href="/blog-compare-one-to-one-forex-mentors-dubai">compare one-to-one forex mentors on a first call</Link>.
              If a balance cannot be said in a group, the room is{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private or group, when the numbers stay private</Link>.
              The agenda once you sit down is{" "}
              <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
              Currency you may already live with, before any of that, is{" "}
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">currency exposure for Abu Dhabi professionals</Link>.
              If you are choosing the mentor for a full working week, read{" "}
              <Link href="/blog-best-forex-mentor-dubai-executives">how to choose a forex mentor in Dubai for executives</Link>.
              If you are comparing the school as a self-directed investor, read{" "}
              <Link href="/blog-best-forex-training-academy-uae-investors">a practical guide to a forex training academy in the UAE</Link>.
              A day that crosses DIFC, Downtown Dubai, Business Bay, the Marina, and Palm Jumeirah still needs a closed door:{" "}
              <Link href="/blog-private-forex-hour-room-difc-marina-palm">how to set the room for a private forex hour</Link>.
              If the words you used were wealth growth, write{" "}
              <Link href="/blog-risk-budget-forex-wealth-growth-dubai">a risk budget before forex sits beside wealth</Link>{" "}
              before the chart is discussed.
              Private one-to-one training for DIFC and business leaders is{" "}
              <Link href="/blog-private-one-to-one-forex-training-difc-dubai">private 1:1 forex training in Dubai</Link>.
              The walkthrough from a free demo to a live ticket is{" "}
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">from your free demo class to live trading</Link>.
              A private forex mentor in Dubai, for a one-to-one meeting, is{" "}
              <Link href="/private-forex-mentor-dubai">private forex mentor Dubai</Link>.
              How that meeting is booked is{" "}
              <Link href="/blog-private-forex-mentor-dubai-one-to-one-meeting">a 1-to-1 meeting before you enrol</Link>.
              What serious adults confirm before a forex trading course is{" "}
              <Link href="/blog-forex-trading-course-dubai-serious-adults">a forex trading course in Dubai</Link>.
              A busy professional starting around a working week can read{" "}
              <Link href="/blog-how-to-start-forex-trading-dubai-busy-professional">how to start forex trading in Dubai as a busy professional</Link>.
              An online trading course in the UAE, compared with a recording library, is{" "}
              <Link href="/blog-online-forex-trading-course-uae-live-vs-recorded">private live mentorship versus recorded courses</Link>.
              One-to-one forex coaching in the UAE, written as a personal trainer plan, is{" "}
              <Link href="/blog-one-to-one-forex-coaching-uae-personal-trainer">how a personal forex trainer runs a private hour</Link>.
              A first-month plan for a forex trading course across the UAE is{" "}
              <Link href="/blog-forex-trading-course-uae-professionals">a forex trading course for UAE professionals</Link>.
            </p>
            <p>
              Before a private booking, three notes answer the questions that usually come first.{" "}
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link>{" "}
              is the list of currencies you may already live with, before a trading account.{" "}
              <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link>{" "}
              is the agenda after you sit down.{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">
                Private or group, when the numbers stay private
              </Link>{" "}
              is the room when a balance cannot be said aloud.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">WHY EQUITY FIN ACADEMY</span>
              <h2>A forex trading academy built on desk experience, not upsells.</h2>
              <p>
                We keep the promise narrow on purpose: understand how price actually moves, and manage risk like a
                professional. Everything else is noise. The enrolment checklist, with both syllabuses written out, is on{" "}
                <Link href="/why-choose-us">Why Choose Us</Link>.
              </p>
            </div>

            <div className="grid-4">
              <div className="card reveal">
                <div className="num">01</div>
                <h3>Institutional pedigree</h3>
                <p>
                  Founded by a full-time forex trader with a background inside institutional trading desks — not a
                  self-taught influencer.
                </p>
              </div>
              <div className="card reveal">
                <div className="num">02</div>
                <h3>Regulated broker access</h3>
                <p>
                  Practical sessions run through Star Trader, a broker regulated by the UAE Securities and
                  Commodities Authority (SCA).
                </p>
              </div>
              <div className="card reveal">
                <div className="num">03</div>
                <h3>Structure, taught on the chart you trade</h3>
                <p>
                  The syllabus is market structure, taught in depth. On MetaTrader 5 that work covers forex, and gold, indices, and stocks alongside it.{" "}
                  <Link href="/stock-market-course-dubai">Stock market course in Dubai</Link>.
                </p>
              </div>
              <div className="card reveal">
                <div className="num">04</div>
                <h3>2,000+ students trained</h3>
                <p>
                  Through the &quot;Equity Global&quot; YouTube channel and live mentorship, across both self-paced
                  and cohort-based formats.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">CORE SKILLS YOU&apos;LL LEARN</span>
              <h2>Everything taught is forex, taught properly.</h2>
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

        <section>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">HOW IT WORKS</span>
              <h2>From enquiry to independent forex trading.</h2>
            </div>
            <div className="process-grid">
              <div className="process-step reveal">
                <div className="step-num">01</div>
                <h3>Enquire &amp; assess level</h3>
                <p>Call or message us. We ask about your experience so you start on the right track.</p>
              </div>
              <div className="process-step reveal">
                <div className="step-num">02</div>
                <h3>Choose your track</h3>
                <p>Basic to Intermediate for fundamentals, or Advanced Institutional Strategies if you already know the basics.</p>
              </div>
              <div className="process-step reveal">
                <div className="step-num">03</div>
                <h3>Learn on a live desk</h3>
                <p>Practical sessions run on Star Trader, an SCA-regulated broker, so what you practise matches a live account.</p>
              </div>
              <div className="process-step reveal">
                <div className="step-num">04</div>
                <h3>Trade with support</h3>
                <p>Continue building consistency with ongoing mentorship after the course ends.</p>
              </div>
            </div>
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
            <div className="section-head reveal">
              <span className="eyebrow">NEW TO FOREX?</span>
              <h2>Start learning before you enrol.</h2>
              <p>
                Free class notes and FAQs for anyone starting forex trading. Busy professional? Get{" "}
                <Link href="/free-trading-plan">the executive&apos;s one-page trading plan</Link>, free, sent to your WhatsApp.
              </p>
            </div>
            <div className="grid-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <Link href="/free-trading-plan" className="card reveal">
                <div className="icon-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z" />
                    <path d="M14 3v6h6M8 13h8M8 17h5" />
                  </svg>
                </div>
                <h3>The executive&apos;s one-page trading plan</h3>
                <p>Capital set aside, risk in AED, hours on Dubai time, and a weekly review. Printable.</p>
              </Link>
              <Link href="/executive-market-briefing" className="card reveal">
                <div className="icon-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </div>
                <h3>Executive Market Briefing</h3>
                <p>A small room in Dubai, plus an online seat. The next date is confirmed on WhatsApp.</p>
              </Link>
              <Link href="/blog" className="card reveal">
                <div className="icon-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z" />
                  </svg>
                </div>
                <h3>Blog</h3>
                <p>Articles on candlesticks, market structure, UAE session times, and risk.</p>
              </Link>
              <Link href="/faq" className="card reveal">
                <div className="icon-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2.2 1.8-2.4 3.3M12 17h.01" />
                  </svg>
                </div>
                <h3>FAQ</h3>
                <p>30+ answers to common questions about learning forex trading.</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="teaser-row">
              <Link href="/gopi-chandran" className="teaser reveal">
                <span className="eyebrow mt-0">THE MENTOR</span>
                <h3>Gopi Chandran, forex mentor</h3>
                <p>Founder and lead forex mentor of Equity Fin Academy in Dubai. Private lessons, group classes, and live trading.</p>
                <span className="arrow">Read the mentor profile →</span>
              </Link>
              <Link href="/courses" className="teaser reveal">
                <span className="eyebrow mt-0">CURRICULUM</span>
                <h3>Compare the two course tracks</h3>
                <p>From candlestick fundamentals to the advanced track, including bot strategy and lifetime WhatsApp support.</p>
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
            <span className="eyebrow">COURSES AND CLASSES</span>
            <h2>Forex courses and investing classes in Dubai.</h2>
            <p>
              Training is in person in Dubai, UAE, and online across the UAE. A <Link href="/courses">forex trading course in Dubai</Link> here is a private one-to-one lesson or a group class, with live trading sessions. The academy is open 24/7, including weekends, and rated 5.0 on Google from 30+ reviews. The Equity Global channels carry 200+ YouTube reviews and comments.
            </p>
            <p>
              Two searches land here. One is a forex training academy in Dubai or the UAE. The other is investing classes nearby: stocks, gold, and forex mixed on a map. Forex is the course. The same MetaTrader 5 work covers gold, indices, and stocks when that is the symbol you bring.
            </p>
            <ul className="guide-list">
              <li>
                <Link href="/courses">Forex trading courses in Dubai</Link> lists the two tracks in teaching order. <Link href="/blog-trading-classes-dubai-formats-fees">Trading classes in Dubai</Link> compares private, group, weekend, and online seats, and what a fee quote should name. <Link href="/blog-premium-forex-programme-dubai">What a premium programme should include</Link> is the checklist before you pay.
              </li>
              <li>
                <Link href="/blog-investing-classes-near-me-dubai">Investing classes near me in Dubai</Link> sorts a map search into forex, stocks, and gold. <Link href="/blog-forex-course-stocks-property-investors-dubai">A forex course when you already hold stocks and property</Link> is the path after that sort, with the flat kept out of the learning amount.
              </li>
              <li>
                <Link href="/blog-stock-trading-classes-near-me-dubai">Stock trading classes near me in Dubai</Link> is the share, the index, or gold. <Link href="/stock-market-course-dubai">The stock market course</Link> is the same work written as a course page. <Link href="/blog-stock-market-courses-dubai-equities-or-forex-mentorship">Stock market courses in Dubai: equities class or forex mentorship</Link> is the decision if you are still choosing between those two searches.
              </li>
              <li>
                <Link href="/blog-personal-finance-classes-near-me-dubai">Personal finance classes near me in Dubai</Link> covers budgeting classes near me and retirement planning classes near me. A chart class is a different room.
              </li>
              <li>
                <Link href="/blog-trading-journal-system-dubai">A trading journal system for busy professionals</Link> is one file and a worked week you can copy. <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link> is the agenda of a one-to-one sitting. <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">When the numbers stay private</Link> is the room if a balance cannot be said aloud. <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link> separates money you already live with from a learning account. <Link href="/blog-choose-forex-mentor-gold-xauusd-dubai">A forex mentor for gold (XAUUSD)</Link> is the test when that chart is already open. <Link href="/blog-q1-2027-forex-learning-roadmap-dubai-executives">A Q1 2027 roadmap for Dubai executives</Link> is January to March.
              </li>
              <li>
                <Link href="/blog-forex-classes-near-me-dubai">Forex classes near me in Dubai</Link> is the visit checklist once you know you want forex. <Link href="/blog-best-forex-mentor-dubai-gopi-chandran-mentorship-guide">A mentorship guide to the best forex mentor in Dubai</Link> is how UAE professionals evaluate Gopi Chandran. <Link href="/blog-executive-forex-course-dubai-private-syllabus">An executive forex course in Dubai</Link> is the private syllabus for a business owner or a DIFC professional. <Link href="/blog-investing-classes-dubai-professionals">Investing classes in Dubai for professionals</Link> separates a chart hour from a portfolio review. <Link href="/blog-executive-forex-course-dubai-2027-guide">A 2027 guide to a forex course in Dubai</Link> is how executives choose private training or a small group. <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">From a free demo class to live trading</Link> is the path after that first sitting. <Link href="/blog-best-forex-training-academy-uae-executive-guide">A 2026–2027 executive guide to the best forex training academy in the UAE</Link> and <Link href="/blog-private-forex-classes-dubai-busy-business-owners">private forex classes for busy business owners</Link> are the notes published on 25 December.
              </li>
              <li>
                <Link href="/blog-private-and-group-forex-classes-dubai">Private and group classes used together</Link> is a month that includes both. <Link href="/blog-private-vs-group-forex-classes-dubai">Private versus group</Link> is the choice between them. <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">When the numbers stay private</Link> is the room if a balance cannot be said aloud.
              </li>
              <li>
                <Link href="/blog-currency-pairs-uae">Currency pairs</Link>, <Link href="/blog-forex-leverage-margin-mt5-uae">leverage and margin on MT5</Link>, and <Link href="/blog-start-forex-trading-uae-mt5">how to start with MT5</Link> are the notes to read before the first ticket.
              </li>
              <li>
                <Link href="/private-group-forex-training-dubai">Private and group classes</Link> compares a one-to-one hour with a cohort.
              </li>
              <li>
                <Link href="/forex-course-abu-dhabi">A forex trading course for Abu Dhabi</Link>, including what people mean when they search for the best forex trading course in Abu Dhabi, is the drive-or-online choice. The classroom is in Dubai. <Link href="/forex-course-sharjah">Sharjah</Link> is the shorter trip, online or in person in Dubai.
              </li>
              <li>
                <Link href="/blog-forex-education-uae">Forex education in the UAE</Link> is what to study before you pay. <Link href="/blog-smart-money-concepts">Smart money concepts</Link> comes after structure.
              </li>
              <li>
                <Link href="/blog-first-private-forex-lesson-dubai">A first private lesson in Dubai</Link> is what to bring and what to ask. <Link href="/blog-evening-group-forex-classes-dubai">Evening group classes</Link> are the shared hour after work on Gulf Standard Time.
              </li>
              <li>
                <Link href="/blog-forex-expats-uae-residency-banking">Forex for expats in the UAE</Link> keeps a residency question, a bank transfer, and a learning account apart. It is not legal or tax advice. <Link href="/blog-forex-mentorship-vs-self-study-dubai">Mentorship, self-study, and online courses</Link> says what each path is for before you pay.
              </li>
              <li>
                <Link href="/blog-forex-position-sizing-high-capital-uae">Position sizing for a high-capital account</Link> is the volume after a learning slice is written in dirhams. <Link href="/blog-forex-broker-due-diligence-uae">A forex broker checklist for UAE residents</Link> is what to read before that slice is deposited.
              </li>
              <li>
                <Link href="/blog-mt5-order-ticket-dubai">The MT5 order ticket</Link> is the window a live hour will point at. <Link href="/blog-choose-forex-mentor-dubai">Choosing a forex mentor in Dubai</Link> is the question about the teacher. <Link href="/blog-evaluate-private-forex-mentor-dubai">How to evaluate a private forex mentor in Dubai</Link> is the questions for one person and what the first session should include. <Link href="/blog-evaluate-forex-mentor-teaching-uae">How to evaluate the teaching process</Link> is what to watch in a demo. <Link href="/blog-forex-performance-review-dubai">A weekly performance review</Link> is twenty-five minutes with the rows you already wrote.
              </li>
              <li>
                <Link href="/blog-live-forex-trading-session-dubai">A live forex session in Dubai</Link> is what the booked hour contains. <Link href="/blog-stock-market-course-dubai-first-weeks">The first weeks of a stock market course</Link> is the drill for a share, an index, or gold.
              </li>
              <li>
                <Link href="/blog-private-one-to-one-forex-training-dubai">Private one-to-one forex training for a fortnight you can keep</Link> is for a busy professional who cannot attend every week. <Link href="/blog-premium-executive-forex-mentorship-dubai">Premium executive forex mentorship in Dubai</Link> is the brief that keeps existing wealth apart from the chart.
              </li>
              <li>
                <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link> separates money you already live with from a forex learning account. <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link> is the agenda after you sit down. <Link href="/blog-forex-training-family-office-abu-dhabi">Forex training for family offices and investors in Abu Dhabi</Link> keeps a learning account apart from capital that already has a job. <Link href="/blog-forex-classes-palm-emirates-hills-business-bay">Forex classes for Palm Jumeirah, Emirates Hills and Business Bay</Link> is the hour when the drive is the constraint. <Link href="/blog-executive-forex-coaching-dubai">Executive forex coaching for business owners</Link> fits a private hour around a company week. <Link href="/blog-executive-forex-coaching-business-bay-downtown-dubai">Executive forex coaching for Business Bay and Downtown Dubai</Link> is that hour when the company already sits in one of those two districts. <Link href="/blog-forex-coaching-entrepreneurs-flexible-week">Private forex coaching for an irregular week</Link> is for founders whose diary will not repeat, including Palm Jumeirah, Emirates Hills, and Business Bay. <Link href="/blog-forex-mentorship-difc-professionals">Forex mentorship for DIFC professionals</Link> is the hour when finance is already the job. <Link href="/blog-forex-portfolio-diversification-uae">Forex beside an existing portfolio</Link> is for investors who already hold capital. <Link href="/blog-private-forex-mentorship-abu-dhabi">Private forex mentorship in Abu Dhabi</Link> is the same hour for a professional week in the capital. <Link href="/blog-forex-training-doctors-engineers-bankers-uae">Forex training for doctors, engineers and bankers</Link> is for a rota rather than an office close.
              </li>
              <li>
                <Link href="/why-choose-us">The enrolment checklist</Link>, <Link href="/best-forex-academy-dubai">how to choose the best forex academy in Dubai</Link>, the <Link href="/success-stories">Google reviews guide</Link>, and <Link href="/contact">contact</Link> are the steps after the reading. The booking rules are on the <Link href="/terms">terms page</Link>. How an enquiry is stored is on the <Link href="/privacy">privacy page</Link>. The school pages are <Link href="/forex-training-academy-dubai">forex training academy Dubai</Link> and <Link href="/forex-training-academy-uae">forex training academy UAE</Link>.
              </li>
            </ul>
          </div>
        </section>

        <TradingPathGuide />
        <SyllabusRequest id="home-syllabus" />

        <YouTubeSection videos={[VIDEOS.howToStart, VIDEOS.whatIsForex, VIDEOS.metatrader]} />

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">COMMON QUESTIONS</span>
              <h2>Frequently asked questions</h2>
            </div>
            <FaqList items={homeFaq} />
            <p style={{ marginTop: 24 }}>
              <Link href="/faq" className="btn btn-outline">
                See All 30+ FAQs
              </Link>
            </p>
          </div>
        </section>

        <section className="tight soft" id="open-equiti-account">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">OPEN AN EQUITI ACCOUNT</span>
              <h2>Open an Equiti account</h2>
            </div>
            <div className="reveal" style={{ maxWidth: "72ch" }}>
              <p>
                Practical class sessions still run on Star Trader, an SCA-regulated broker. Separately, Gopi Chandran is an independent introducing broker for Equiti. Equity Fin Academy is independent of Equiti and does not hold client money. The button opens a Standard account application with Equiti Brokerage (Seychelles) Ltd.
              </p>
              <EquitiCta />
              <p>
                <Link href="/equiti-review-uae-gcc">Read the Equiti review for UAE and GCC traders</Link>
              </p>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="topics-row reveal">
              <Link href="/equiti-review-uae-gcc" className="topic-chip">Open an Equiti account</Link>
              <Link href="/blog-forex-expats-uae-residency-banking" className="topic-chip">Forex for expats in the UAE</Link>
              <Link href="/blog-forex-mentorship-vs-self-study-dubai" className="topic-chip">Mentorship or self-study</Link>
              <Link href="/blog-currency-exposure-abu-dhabi-professionals" className="topic-chip">Currency exposure in Abu Dhabi</Link>
              <Link href="/blog-private-forex-mentorship-hour-dubai" className="topic-chip">One private mentorship hour</Link>
              <Link href="/blog-forex-position-sizing-high-capital-uae" className="topic-chip">Position size for a large account</Link>
              <Link href="/blog-forex-broker-due-diligence-uae" className="topic-chip">Forex broker checklist</Link>
              <Link href="/blog-forex-performance-review-dubai" className="topic-chip">Weekly performance review</Link>
              <Link href="/blog-forex-course-lump-sum-business-owners-dubai" className="topic-chip">Lump sum before a forex course</Link>
              <Link href="/blog-one-to-one-forex-mentor-review-results-abu-dhabi-difc" className="topic-chip">Review your results with a mentor</Link>
              <Link href="/blog-compare-one-to-one-forex-mentors-dubai" className="topic-chip">Compare mentors on a first call</Link>
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai" className="topic-chip">Private or group, when numbers stay private</Link>
              <Link href="/blog-one-to-one-forex-coaching-uae-personal-trainer" className="topic-chip">One-to-one forex coaching UAE</Link>
              <Link href="/blog-forex-trading-course-uae-professionals" className="topic-chip">Forex trading course UAE</Link>
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading" className="topic-chip">Free demo to live trading</Link>
              <Link href="/blog-trading-classes-dubai-formats-fees" className="topic-chip">Trading classes in Dubai</Link>
              <Link href="/blog-private-forex-hour-room-difc-marina-palm" className="topic-chip">The room for a private forex hour</Link>
              <Link href="/blog-risk-budget-forex-wealth-growth-dubai" className="topic-chip">A risk budget before forex</Link>
              <Link href="/blog-forex-course-stocks-property-investors-dubai" className="topic-chip">Forex course if you hold stocks and property</Link>
              <Link href="/blog-evaluate-forex-mentor-teaching-uae" className="topic-chip">Mentor teaching checklist</Link>
              <Link href="/blog-private-one-to-one-forex-training-dubai" className="topic-chip">Private one-to-one forex training</Link>
              <Link href="/blog-premium-executive-forex-mentorship-dubai" className="topic-chip">Executive mentorship brief</Link>
              <Link href="/blog-forex-mentorship-difc-professionals" className="topic-chip">DIFC forex mentorship</Link>
              <Link href="/blog-forex-coaching-entrepreneurs-flexible-week" className="topic-chip">Coaching for an irregular week</Link>
              <Link href="/blog-private-forex-mentorship-abu-dhabi" className="topic-chip">Private mentorship in Abu Dhabi</Link>
              <Link href="/blog-forex-training-doctors-engineers-bankers-uae" className="topic-chip">Doctors, engineers and bankers</Link>
              <Link href="/blog-executive-forex-coaching-dubai" className="topic-chip">Executive forex coaching</Link>
              <Link href="/blog-forex-portfolio-diversification-uae" className="topic-chip">Forex and a portfolio</Link>
              <Link href="/terms" className="topic-chip">Terms of a booking</Link>
              <Link href="/blog-stock-trading-classes-near-me-dubai" className="topic-chip">Stock trading classes near me</Link>
              <Link href="/blog-choose-forex-mentor-dubai" className="topic-chip">Choose a forex mentor</Link>
              <Link href="/blog-forex-chart-timeframes-dubai" className="topic-chip">Chart timeframes for class</Link>
              <Link href="/blog-mt5-order-ticket-dubai" className="topic-chip">MT5 order ticket</Link>
              <Link href="/forex-training-academy-dubai" className="topic-chip">In-person training in Dubai</Link>
              <Link href="/courses" className="topic-chip">forex course and forex classes in Dubai</Link>
              <Link href="/forex-training-academy-uae" className="topic-chip">Forex training across the UAE</Link>
              <Link href="/forex-academy-in-dubai" className="topic-chip">Learning forex in Dubai</Link>
              <Link href="/best-forex-course-dubai" className="topic-chip">How to choose a forex course</Link>
              <Link href="/private-group-forex-training-dubai" className="topic-chip">Private and Group Classes</Link>
              <Link href="/blog-forex-course-dubai-beginners" className="topic-chip">Beginner Course: What to Expect</Link>
              <Link href="/blog-private-vs-group-forex-classes-dubai" className="topic-chip">Private vs Group Classes</Link>
              <Link href="/blog-how-to-start-forex-trading-dubai" className="topic-chip">How to start forex trading in Dubai</Link>
              <Link href="/blog-stock-market-course-dubai-first-weeks" className="topic-chip">Stock course: first weeks</Link>
              <Link href="/blog-start-forex-trading-uae-mt5" className="topic-chip">Start Forex with MT5</Link>
              <Link href="/blog-currency-pairs-uae" className="topic-chip">Currency Pairs</Link>
              <Link href="/blog-forex-economic-calendar-dubai" className="topic-chip">Economic Calendar in Dubai</Link>
              <Link href="/blog-smart-money-concepts" className="topic-chip">Smart Money Concepts</Link>
              <Link href="/blog-market-structure" className="topic-chip">Market Structure</Link>
              <Link href="/blog-candlestick-patterns" className="topic-chip">Candlestick Patterns</Link>
              <Link href="/blog-risk-management" className="topic-chip">Risk Management</Link>
              <Link href="/blog-forex-trading-courses-dubai" className="topic-chip">How to read a course syllabus</Link>
              <Link href="/blog-one-to-one-forex-classes-dubai" className="topic-chip">Prepare for a one-to-one class</Link>
              <Link href="/stock-market-course-dubai" className="topic-chip">Stock Market Course Dubai</Link>
              <Link href="/forex-course-fees-dubai" className="topic-chip">Forex Course Fees Dubai</Link>
              <Link href="/private-forex-mentor-dubai" className="topic-chip">Forex mentor in Dubai</Link>
              <Link href="/forex-mentorship-dubai" className="topic-chip">Forex Mentorship Dubai</Link>
              <Link href="/smc-ict-trading-course-dubai" className="topic-chip">SMC and ICT Course</Link>
              <Link href="/weekend-forex-classes-dubai" className="topic-chip">Weekend Forex Classes</Link>
              <Link href="/blog" className="topic-chip">Forex class notes</Link>
              <Link href="/blog-first-private-forex-lesson-dubai" className="topic-chip">First private lesson in Dubai</Link>
              <Link href="/blog-evening-group-forex-classes-dubai" className="topic-chip">Evening group classes</Link>
              <Link href="/forex-course-abu-dhabi" className="topic-chip">Forex course for Abu Dhabi</Link>
              <Link href="/success-stories" className="topic-chip">Google reviews</Link>
              <Link href="/gopi-chandran" className="topic-chip">Gopi Chandran, forex mentor</Link>
              <Link href="/best-forex-academy-dubai" className="topic-chip">How to choose a forex academy in Dubai</Link>
              <Link href="/blog-evaluate-private-forex-mentor-dubai" className="topic-chip">Evaluate a private forex mentor</Link>
              <Link href="/blog-executive-forex-coaching-business-bay-downtown-dubai" className="topic-chip">Coaching in Business Bay and Downtown</Link>
              <Link href="/contact" className="topic-chip">Book a class in Dubai</Link>
              <Link href="/blog-personal-finance-classes-near-me-dubai" className="topic-chip">Personal finance classes near me</Link>
              <Link href="/blog-private-and-group-forex-classes-dubai" className="topic-chip">Private and group classes together</Link>
              <Link href="/blog-forex-leverage-margin-mt5-uae" className="topic-chip">Leverage and margin on MT5</Link>
              <Link href="/blog-investing-classes-near-me-dubai" className="topic-chip">Investing classes near me</Link>
              <Link href="/blog-gold-xauusd-course-dubai" className="topic-chip">Gold (XAUUSD) course</Link>
              <Link href="/blog-group-forex-classes-friends-dubai" className="topic-chip">Group classes for friends</Link>
              <Link href="/blog-forex-spreads-swaps-pip-value-uae" className="topic-chip">Spreads, swaps, and pip value</Link>
              <Link href="/blog-prepare-group-forex-class-dubai" className="topic-chip">Prepare for a group class</Link>
            </div>
          </div>
        </section>

        <ClosingCtaFaq />
      </main>

      <Footer />
    </>
  );
}
