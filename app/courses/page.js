import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import YouTubeSection from "../components/YouTubeSection";
import Link from "next/link";
import BookingSwitch from "../components/BookingSwitch";
import MentorTrust from "../components/MentorTrust";
import TradingPathGuide from "../components/TradingPathGuide";
import SyllabusRequest from "../components/SyllabusRequest";
import ClosingCtaFaq from "../components/ClosingCtaFaq";
import OpenChatLink from "../components/OpenChatLink";
import { advancedTopics, basicTopics } from "../lib/curriculum";
import { pageMetadata } from "../lib/seo";
import RelatedTraining from "../components/RelatedTraining";
import FaqList from "../components/FaqList";
import { breadcrumbSchema, courseSchemas, faqPageSchema, localAcademySchema, personSchema, webPageSchema } from "../lib/schema";
import { VIDEOS } from "../lib/videos";
import { ADVANCED_COURSE, BASIC_COURSE, contactCourseHref } from "../lib/courseChoice";
import { STARTRADER_LIVE_URL, whatsappHref } from "../lib/whatsapp";
import BookDemoWhatsApp from "../components/BookDemoWhatsApp";
import PageLeadCta from "../components/PageLeadCta";

const coursesTitle = "Forex Course Dubai | Private 1:1 and Group";
const coursesDescription =
  "Forex course in Dubai with mentor Gopi Chandran. Private one-to-one or a small group, in person or online. Book a 1-to-1 meeting. Training from AED 2,000.";

export const metadata = pageMetadata({
  title: "Forex Course in Dubai | Private 1-to-1 with Gopi Chandran",
  description: coursesDescription,
  keywords:
    "forex course Dubai, forex trading courses in Dubai, forex education UAE, private forex classes Dubai, group forex classes Dubai, stock trading classes near me Dubai, investing classes near me Dubai",
  path: "/courses",
});

const courseFaq = [
  {
    q: "Which track should I start with?",
    text: "If you're new to trading, start with Basic to Intermediate — it covers forex fundamentals, candlestick patterns and market structure. If you already understand these, Advanced Institutional Strategies goes straight into institutional tools.",
  },
  {
    q: "Does the syllabus cover other markets?",
    text: "Both tracks are forex courses, taught as one market-structure framework. Practical sessions use MetaTrader 5, so the same chart work also covers gold, indices, and stocks the broker lists, alongside forex.",
  },
  {
    q: "Do you offer investing or stock trading classes near me in Dubai?",
    text: "The courses on this page are forex tracks. A live private or group hour can mark a share, an index, or gold on MetaTrader 5 when you name that symbol. Classes are in person in Dubai, UAE, or online across the UAE. This is not a budgeting or retirement class, and the academy does not publish a list of shares to buy. Private and group training starts from AED 2,000.",
  },
  {
    q: "What is Lifetime Support via WhatsApp?",
    text: "Students on the Advanced Institutional Strategies track get ongoing access to the instructor via WhatsApp for questions after the course ends.",
  },
  {
    q: "Do you offer private one-to-one lessons?",
    text: "Yes. Private one-to-one forex lessons are available in Dubai, UAE, including live trading sessions and training. Group cohorts are available too. Private and group forex training starts from AED 2,000, with the programme tailored to your experience, schedule and goals.",
  },
  {
    q: "Is broker access included in the course fee?",
    text: "Practical sessions are run through Star Trader, an SCA-regulated broker. The pricing page lists what a track includes. Call or WhatsApp for current enrolment and account details. The course fee and the broker balance are separate.",
  },
  {
    q: "What time is the forex trading course in Dubai?",
    text: "Classes use Gulf Standard Time, UTC+4, the same clock in every emirate. Evening group classes are often after 7pm so a Sunday-to-Thursday workday can finish first. The hour is agreed when you enquire. The academy is open 7 days a week. From Saturday morning until Monday morning, UAE time, the forex market is shut, so a weekend hour can review a chart.",
  },
  {
    q: "Can I take the forex trading course online from Abu Dhabi or Sharjah?",
    text: "Yes. In-person classes are in Dubai, UAE. The same private or group course is taught live online across the UAE, including Abu Dhabi and Sharjah, on Gulf Standard Time. There is no second campus.",
  },
  {
    q: "Is there a free demo, and what does training start from?",
    text: "Book a free demo class before you choose a track. Private and group forex training starts from AED 2,000. WhatsApp is +971 55 904 7030.",
  },
];

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export default function CoursesPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: coursesTitle,
          description: coursesDescription,
          path: "/courses",
          dateModified: "2026-12-31",
        })}
      />
      <JsonLd data={localAcademySchema()} />
      <JsonLd data={personSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Forex Courses", path: "/courses" },
        ])}
      />
      <JsonLd data={courseSchemas()} />
      <JsonLd data={faqPageSchema(courseFaq)} />
      <Header active="courses" />

      <main>
        <section className="tight page-intro">
          <div className="container offer-grid">
            <div>
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span className="sep">/</span>
                <span className="current">Forex Courses</span>
              </nav>
              <span className="eyebrow">CURRICULUM</span>
              <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", maxWidth: "18ch" }}>
                Forex trading courses in Dubai
              </h1>
              <p style={{ maxWidth: "46ch", marginTop: 18 }}>
                A forex trading course in Dubai at Equity Fin Academy is taught by{" "}
                <Link href="/gopi-chandran">Gopi Chandran</Link>. Book a free demo class. Private one-to-one or small
                group classes, in Dubai or online. Courses from AED 2,000, with the programme tailored to your
                experience, schedule and goals.
              </p>
              <PageLeadCta
                path="/courses"
                pageName="the courses page"
                message="Hi, I was on the courses page (/courses) at Equity Fin Academy and would like to book a 1-to-1 meeting with the mentor."
              />
              <BookDemoWhatsApp message="Hi, I was on the courses page (/courses) at Equity Fin Academy and would like to book a free demo class." />
              <p style={{ maxWidth: "46ch", marginTop: 8 }}>
                Private 1:1 and group forex training starts from AED 2,000. A demo class is free. WhatsApp +971 55 904 7030.
              </p>
              <MentorTrust />
            </div>
            <div className="info-card offer-card">
              <BookingSwitch id="courses-booking" defaultOffer="meet" />
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <p style={{ maxWidth: "66ch", marginTop: 0 }}>
              Two live tracks for a group class or a private lesson, in Dubai, UAE, and online across the UAE. Start at the level that matches the chart you can already read. Practical sessions run on a regulated broker. The academy is open 7 days a week and rated 5.0 on Google from 30+ reviews. Compare the rooms on{" "}
              <Link href="/private-group-forex-training-dubai">private and group forex training</Link>. Gold, indices, and stocks on the same platform are the{" "}
              <Link href="/stock-market-course-dubai">stock market course</Link>. A map search that mixes those subjects is explained in{" "}
              <Link href="/blog-investing-classes-near-me-dubai">investing classes near me in Dubai</Link>.
            </p>
            <p style={{ maxWidth: "66ch" }}>
              If you searched for forex trading courses in Dubai, or trading classes in Dubai, this page is the topic order. People comparing from Abu Dhabi, including a search for the best forex trading course in Abu Dhabi, start from the{" "}
              <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link>: the classroom is in Dubai, or the hour is online. A share, an index, or gold on the same platform is the{" "}
              <Link href="/stock-market-course-dubai">stock market course in Dubai</Link>. Which dirhams a private hour may see is{" "}
              <Link href="/blog-personal-capital-map-before-forex-dubai">a personal capital map</Link>. When those numbers cannot be said in a group, the room is{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private rather than group</Link>. How the formats and the fee quote compare is in{" "}
              <Link href="/blog-trading-classes-dubai-formats-fees">trading classes in Dubai: formats and fees</Link>. What a fuller programme should contain before you pay is in{" "}
              <Link href="/blog-premium-forex-programme-dubai">what a premium forex programme in Dubai should include</Link>. Read <Link href="/blog-currency-pairs-uae">how a pair is quoted</Link>, <Link href="/blog-forex-leverage-margin-mt5-uae">leverage and margin on MT5</Link>, and <Link href="/blog-start-forex-trading-uae-mt5">how to start with MT5</Link> before the first ticket. A month that books a private hour and a group seat is <Link href="/blog-private-and-group-forex-classes-dubai">how to use both</Link>. The choice between them is <Link href="/blog-private-vs-group-forex-classes-dubai">private versus group</Link>. The first month in the city is{" "}
              <Link href="/blog-how-to-start-forex-trading-dubai">how to start forex trading in Dubai</Link>. What the fee includes is on{" "}
              <Link href="/pricing">pricing</Link>. The city page is{" "}
              <Link href="/forex-academy-in-dubai">forex courses in Dubai</Link>.
              Executives choosing a teacher can read{" "}
              <Link href="/blog-best-forex-mentor-dubai-executives">how to choose a forex mentor in Dubai</Link>.
              An executive forex course, written as a private syllabus rather than a 2027 calendar, is{" "}
              <Link href="/blog-executive-forex-course-dubai-private-syllabus">the executive forex course in Dubai</Link>.
              Investing classes for a professional who already holds a portfolio are{" "}
              <Link href="/blog-investing-classes-dubai-professionals">investing classes in Dubai for professionals</Link>.
              Investors comparing private and group study can read{" "}
              <Link href="/blog-best-forex-training-academy-uae-investors">a practical guide to a forex training academy in the UAE</Link>.
              The agenda of one private sitting is{" "}
              <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
              When a balance cannot be said in a group, read{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private or group, when the numbers stay private</Link>.
              Currency an Abu Dhabi professional may already live with is{" "}
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">currency exposure for Abu Dhabi professionals</Link>.
              If the chart is already gold, the mentor questions are in{" "}
              <Link href="/blog-choose-forex-mentor-gold-xauusd-dubai">how to choose a forex mentor in Dubai for gold</Link>.
              Executives comparing academies can read{" "}
              <Link href="/blog-best-forex-academy-dubai-executive-checklist">an executive checklist for the best forex academy in Dubai</Link>.
              The fee guide for a private hour beside a group seat is{" "}
              <Link href="/blog-forex-course-fees-dubai-private-vs-group">forex course fees in Dubai: private 1:1 vs group</Link>.
              Private one-to-one training for DIFC and business leaders is{" "}
              <Link href="/blog-private-one-to-one-forex-training-difc-dubai">private 1:1 forex training in Dubai</Link>.
              The walkthrough from a free demo to a live ticket is{" "}
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">from your free demo class to live trading</Link>.
              One-to-one forex coaching in the UAE, written as a personal trainer plan, is{" "}
              <Link href="/blog-one-to-one-forex-coaching-uae-personal-trainer">how a personal forex trainer runs a private hour</Link>.
              A first-month plan for a forex trading course across the UAE is{" "}
              <Link href="/blog-forex-trading-course-uae-professionals">a forex trading course for UAE professionals</Link>.
              A practical evaluation guide is{" "}
              <Link href="/blog-best-forex-mentor-dubai-how-to-choose">how to choose the best forex mentor in Dubai</Link>.
              Private coaching for DIFC and Business Bay professionals is{" "}
              <Link href="/blog-private-forex-coaching-difc-business-bay-professionals">a disciplined trading routine for those districts</Link>.
              A 2027 plan for a forex course in Dubai is{" "}
              <Link href="/blog-executive-forex-course-dubai-2027-guide">the executive forex course Dubai 2027 guide</Link>.
              How UAE professionals evaluate the mentor is{" "}
              <Link href="/blog-best-forex-mentor-dubai-gopi-chandran-mentorship-guide">the best forex mentor in Dubai mentorship guide</Link>.
              Yesterday&apos;s executive comparison is{" "}
              <Link href="/blog-best-forex-training-academy-uae-executive-guide">the best forex training academy in the UAE</Link>.
            </p>
            <p style={{ maxWidth: "66ch" }}>
              <Link href="/blog-forex-mentorship-vs-self-study-dubai">Mentorship, self-study, and a live online course</Link> are three different jobs. <Link href="/blog-forex-expats-uae-residency-banking">Forex for expats in the UAE</Link> keeps a visa question and a bank question off the chart. Two notes help before you choose the hour. <Link href="/blog-forex-chart-timeframes-dubai">Which chart timeframe to open</Link> is the button to have ready. <Link href="/blog-mt5-order-ticket-dubai">The MT5 order ticket</Link> names the fields a live hour will point at. After a few demo fills, <Link href="/blog-forex-performance-review-dubai">a weekly performance review</Link> is how a busy week looks at those rows. Choose the first hour before you ask for a price. A shared evening after a UAE workday is{" "}
              <Link href="/blog-evening-group-forex-classes-dubai">evening group classes on Gulf Standard Time</Link>. A private hour on your own chart is{" "}
              <Link href="/blog-first-private-forex-lesson-dubai">what to bring and ask in a first private lesson</Link>. The catalogue of notes is the <Link href="/blog">blog</Link>. Abu Dhabi students start with the{" "}
              <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link>. The advanced vocabulary, after you can mark a swing, is{" "}
              <Link href="/blog-smart-money-concepts">smart money concepts</Link>. Professionals in Abu Dhabi who want a private mentor, rather than a note about the drive, can read <Link href="/blog-private-forex-mentorship-abu-dhabi">private forex mentorship in Abu Dhabi</Link>. The exposure they may already have, before a trading account, is <Link href="/blog-currency-exposure-abu-dhabi-professionals">currency exposure for Abu Dhabi professionals</Link>. Doctors, engineers, and bankers with a rota can read <Link href="/blog-forex-training-doctors-engineers-bankers-uae">forex training for those careers</Link>. A private hour once a fortnight is <Link href="/blog-private-one-to-one-forex-training-dubai">private one-to-one forex training in Dubai</Link>. The agenda of one sitting is <Link href="/blog-private-forex-mentorship-hour-dubai">what a private mentorship hour contains</Link>. Questions for one private mentor are in <Link href="/blog-evaluate-private-forex-mentor-dubai">how to evaluate a private forex mentor in Dubai</Link>. The sheet for two calls is <Link href="/blog-compare-one-to-one-forex-mentors-dubai">how to compare mentors on a first call</Link>. The mentor profile is <Link href="/gopi-chandran">Gopi Chandran, forex mentor in Dubai</Link>. The school checklist is <Link href="/best-forex-academy-dubai">how to choose a forex academy in Dubai</Link>. An executive who already holds capital should read <Link href="/blog-premium-executive-forex-mentorship-dubai">the mentorship brief</Link> before the first paid hour. Google reviews stay on Google. The <Link href="/success-stories">reviews page</Link> explains the 5.0 listing. The message itself is <Link href="/contact">contact</Link>. The booking rules are on the <Link href="/terms">terms page</Link>.
            </p>
            <div className="cta-row">
              <Link href="/book-meeting" className="btn btn-primary">
                Book a 1-to-1 meeting with the mentor
              </Link>
              <Link href="/free-demo" className="btn btn-outline">
                Free demo class
              </Link>
              <a href={whatsappHref("Hi, I was on the courses page (/courses) at Equity Fin Academy and would like to book a free demo class.")} className="btn btn-outline" target="_blank" rel="noopener noreferrer" data-wa-label="Book your free demo on WhatsApp">
                WhatsApp +971 55 904 7030
              </a>
              <a href="tel:+971559047030" className="btn btn-outline">
                Call +971 55 904 7030
              </a>
              <OpenChatLink className="btn btn-outline">Enquire</OpenChatLink>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">WHO THE COURSES ARE FOR</span>
            <h2>Forex trading courses in Dubai, for a week that is already full.</h2>
            <p>
              On this page the phrase means two live tracks, taught by <Link href="/gopi-chandran">Gopi Chandran</Link>, in person in Dubai, UAE, or online across the UAE on Gulf Standard Time. Private one-to-one or a small group. Training starts from AED 2,000. The fee for the format you name is quoted in AED when you enquire. It is not a broker deposit. The agenda of a private sitting is <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>. If a balance cannot be said in the group, read <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private or group, when the numbers stay private</Link>. Abu Dhabi professionals who already live with more than one currency should read <Link href="/blog-currency-exposure-abu-dhabi-professionals">currency exposure before a forex course</Link>. The file a short evening can finish is <Link href="/blog-trading-journal-system-dubai">a trading journal system for busy professionals</Link>. The path from a free demo into a paid month is <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">from your free demo class to live trading</Link>. A timed script for a private mentor demo is <Link href="/blog-best-forex-mentor-dubai-demo-script">a 20-minute demo script before you choose a private forex mentor in Dubai</Link>.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>If this is you</th>
                    <th>Start here</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>You run a company, sit in DIFC, or manage your own capital, and the week is already full.</td>
                    <td>Name two times you can keep before you choose a track. The diary note is <Link href="/blog-executive-forex-study-schedule-dubai">how a full week places the hour</Link>.</td>
                  </tr>
                  <tr>
                    <td>You cannot yet say what a candle did, or which currency in the pair is the base.</td>
                    <td>Basic to Intermediate, in the order below. Do not book the advanced track to skip the swing.</td>
                  </tr>
                  <tr>
                    <td>You can already point at a swing high and a swing low.</td>
                    <td>Advanced Institutional Strategies. The later tools assume that sentence.</td>
                  </tr>
                  <tr>
                    <td>The balance, the employer, or family capital cannot be said in a group.</td>
                    <td>A private hour. The room for that case is <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private or group, when the numbers stay private</Link>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              What to check before you pay for a longer seat is{" "}
              <Link href="/blog-premium-forex-programme-dubai">what a premium forex programme in Dubai should include</Link>. How to read any school&apos;s topic list, including this one, is{" "}
              <Link href="/blog-forex-trading-courses-dubai">how to read a forex course syllabus</Link>. A <Link href="/free-demo">free demo class</Link> is how you see the hour before the quote becomes a month.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">HOW ENROLMENT WORKS</span>
              <h2>Three steps to your first class</h2>
            </div>
            <div className="process-grid">
              <div className="process-step reveal">
                <div className="step-num">01</div>
                <h3>Enquire</h3>
                <p>Call or message us and tell us your current trading experience.</p>
              </div>
              <div className="process-step reveal">
                <div className="step-num">02</div>
                <h3>Pick a track</h3>
                <p>Basic to Intermediate, or Advanced Institutional Strategies.</p>
              </div>
              <div className="process-step reveal">
                <div className="step-num">03</div>
                <h3>Attend live sessions</h3>
                <p>Practical classes on Star Trader, an SCA-regulated broker.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="course-grid">
              <div className="course-card reveal" id="basic-to-intermediate">
                <span className="level">TRACK 01</span>
                <h3>Basic to Intermediate Course</h3>
                <p className="desc">
                  For traders starting from the fundamentals — how to read a chart, understand structure, and
                  recognise where smart money is positioned.
                </p>
                <ul className="course-list">
                  {basicTopics.map((item) => (
                    <li key={item}>
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="cta-row">
                  <Link href={contactCourseHref(BASIC_COURSE)} className="btn btn-outline btn-block">
                    Enquire About This Course
                  </Link>
                </div>
              </div>

              <div className="course-card featured reveal" id="advanced-institutional">
                <span className="level">TRACK 02</span>
                <h3>Advanced Institutional Strategies</h3>
                <p className="desc">
                  For traders who already understand the basics and want the frameworks used on institutional desks
                  — market profile and risk discipline.
                </p>
                <ul className="course-list">
                  {advancedTopics.map((item) => (
                    <li key={item}>
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="cta-row">
                  <Link href={contactCourseHref(ADVANCED_COURSE)} className="btn btn-primary btn-block">
                    Enquire About This Course
                  </Link>
                </div>
              </div>
            </div>
            <p className="text-center" style={{ marginTop: 28 }}>
              <Link href="/pricing" className="btn btn-outline">
                View Pricing &amp; What&apos;s Included
              </Link>
            </p>
          </div>
        </section>

        <section className="tight" id="syllabus">
          <div className="container prose-block">
            <span className="eyebrow">SYLLABUS IN TEACHING ORDER</span>
            <h2>What each line of the forex course is for.</h2>
            <p>
              The cards above are the topic names. This section is what those names mean in a live class in Dubai, UAE, or online across the UAE, so you can tell whether you already have the skill. The page is the course. It is not a brochure that sends you somewhere else for the curriculum. Private and group forex training starts from AED 2,000. A <Link href="/free-demo">free demo class</Link> is how you see the teaching before you choose a track.
            </p>
            <h3>Basic to Intermediate, in the order it is taught</h3>
            <p>
              <strong>Basics of forex.</strong> You should be able to say what a currency pair is, which currency is the base, which is the quote, and what a pip is on the pair in front of you. The dirham&apos;s link to the US dollar is why USD pairs feel familiar to many people in the UAE. That familiarity is not the same as being able to read the quote. The written version is <Link href="/blog-currency-pairs-uae">currency pairs for learners in the UAE</Link>.
            </p>
            <p>
              <strong>Candlestick patterns.</strong> One candle has an open, a high, a low, and a close. The class asks you to say what that candle did before anyone names a pattern. A pattern name without that sentence is decoration. Read <Link href="/blog-candlestick-patterns">how to read candlesticks</Link> if you want the vocabulary the night before.
            </p>
            <p>
              <strong>HA pattern strategy.</strong> Heikin Ashi is a smoother view of the same price, taught after you can read a normal candle. It is not a second market and it is not a shortcut past structure. If the normal candle is still unclear, this line waits.
            </p>
            <p>
              <strong>Market structure.</strong> You point at the last two swing highs and the last two swing lows and say whether that sequence is a trend or a range. Everything later in the course hangs on this. The plain-language note is <Link href="/blog-market-structure">what market structure is</Link>.
            </p>
            <p>
              <strong>Orders placed by smart money, and imbalance.</strong> These lines come after you can mark a swing. The class looks for one sweep or one gap on a chart you can already describe. The vocabulary is not a separate product. <Link href="/blog-smart-money-concepts">Smart money concepts for beginners</Link> is the drill: one swing, then the word.
            </p>
            <p>
              <strong>Indicators, and the G.C. strategy.</strong> An indicator is a second look at structure you have already marked. The G.C. strategy is taught on the chart in class. These public notes do not reprint it as a formula you can paste into a platform. If a page offers you the formula without the swing, it has skipped the course.
            </p>
            <h3>Advanced Institutional Strategies, after the swing is familiar</h3>
            <p>
              This track assumes the basic lines are familiar. Booking it to save time, when the swing is still unclear, usually means paying to hear the beginner lessons inside an advanced hour. The advanced list adds fundamental analysis, tools used on institutional desks, market profile, volume read alongside smart money concepts, Fibonacci retracement, risk and psychology, and bot-trading concepts. Lifetime WhatsApp with the instructor after the course belongs to this track. It is not a booked one-to-one hour, and it is not included with Basic to Intermediate.
            </p>
            <p>
              Fundamental analysis here means you can find a scheduled release and say what the calendar says, in Gulf Standard Time, before you decide whether your chart hour should avoid it. The diary is <Link href="/blog-forex-economic-calendar-dubai">how to read a forex economic calendar in Dubai</Link>. Market profile and volume are taught on the platform in the room, on a chart you can point at. Fibonacci is a measuring tool on that same chart, not a prediction. Risk and psychology in this track sit on top of the dirham work in <Link href="/blog-risk-management">how much to risk per trade</Link>. A business owner who needs the rules above that arithmetic should read <Link href="/blog-forex-risk-framework-business-owners-dubai">the risk framework for business owners in Dubai</Link>.
            </p>
            <p>
              Bot-trading concepts are explained so you know what an automated tool is claiming to do. A concept in a lesson is not a robot included with the fee. Practical sessions still run on MetaTrader 5, through StarTrader, regulated by the UAE Securities and Commodities Authority. You open the account yourself. The course fee and the broker balance are separate. The window the hour will point at is <Link href="/blog-mt5-order-ticket-dubai">the MT5 order ticket</Link>.
            </p>
            <p>
              A group cohort follows this list on one shared clock. A private lesson can use the same list on your chart, or spend the hour on a question you brought. Executives who need the hour to fit a Sunday-to-Thursday week should read <Link href="/blog-executive-forex-study-schedule-dubai">how to fit forex learning around a busy executive schedule</Link> before they ask for a morning that does not exist. The message itself goes to <Link href="/contact">contact</Link>.
            </p>
          </div>
        </section>

        <section className="tight" id="private-one-to-one">
          <div className="container prose-block">
            <span className="eyebrow">PRIVATE ONE-TO-ONE</span>
            <h2>Private lessons and live trading sessions.</h2>
            <p>
              Alongside the two group tracks, Equity Fin Academy offers private one-to-one forex lessons in Dubai, UAE, and online across the UAE. A private lesson is your chart and your questions with the instructor, and it
              includes live trading sessions and training. Group cohorts include live trading sessions as well. Private and
              group forex training starts from AED 2,000. Lifetime WhatsApp access stays on
              the Advanced track only and is not a booked one-to-one hour.{" "}
              <Link href="/private-group-forex-training-dubai">Private and group forex training</Link> compares the two
              rooms. Investors who already decide a personal sleeve, with no second principal in the room, can read{" "}
              <Link href="/blog-forex-mentorship-self-directed-investors-dubai">forex mentorship for self-directed investors in Dubai</Link>.
              A professional who can keep one private sitting in a month, rather than every fortnight, can read{" "}
              <Link href="/blog-vip-one-to-one-forex-programme-dubai">a VIP one-to-one hour for a busy month</Link>.
            </p>
            <h2>How the forex trading course runs in the UAE</h2>
            <p>
              The classroom is in Dubai, UAE. Ask for directions on WhatsApp once a time is agreed. Students in Abu Dhabi, Sharjah, and the other emirates take the same private or group course live online. Dubai students can choose the room or the screen. Gulf Standard Time is UTC+4 all year, so 7pm is 7pm in every emirate.
            </p>
            <p>
              Evening groups are often after 7pm Gulf Standard Time, once a Sunday-to-Thursday workday has finished. The exact hour is agreed when you enquire. The academy is open 24/7. From Saturday morning until Monday morning, UAE time, the forex market is shut, so a weekend hour can still review a chart you marked during the week. A <Link href="/free-demo">free demo class</Link> is how you see the teaching before you pick a track. Private and group training starts from AED 2,000.
            </p>
            <p>
              The capital&apos;s choice, online or a visit to Dubai, is the <Link href="/forex-course-abu-dhabi">currency trading course for Abu Dhabi</Link>. Sharjah students use the <Link href="/forex-course-sharjah">forex course in Sharjah</Link>. People who live or work in Dubai Marina, DIFC, or Business Bay can read <Link href="/blog-executive-forex-study-schedule-dubai">how a full week places the private hour</Link> before they book. WhatsApp is <a href="https://wa.me/971559047030" target="_blank" rel="noopener noreferrer">+971 55 904 7030</a>.
            </p>
          </div>
        </section>

        <section className="tight broker-section soft" id="live-trading">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">PRACTICAL SESSIONS</span>
              <h2>Trade through a regulated broker, not a demo gimmick.</h2>
            </div>
            <div className="broker-panel reveal">
              <div className="broker-mark">STAR TRADER</div>
              <div className="broker-copy">
                <span className="badge">SCA-REGULATED</span>
                <h3>Our practical sessions run through Star Trader</h3>
                <p style={{ margin: 0 }}>
                  Star Trader is regulated by the UAE Securities and Commodities Authority (SCA), so the platform
                  mechanics you practise on in class match what you&apos;d use in a live, regulated account.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">COURSE FAQS</span>
              <h2>Questions about the curriculum</h2>
            </div>
            <FaqList items={courseFaq} />
            <p style={{ marginTop: 24 }}>
              <Link href="/faq" className="btn btn-outline">
                See All 30+ FAQs
              </Link>
            </p>
          </div>
        </section>

        <TradingPathGuide />
        <SyllabusRequest id="courses-syllabus" />

        <YouTubeSection videos={[VIDEOS.howToStart, VIDEOS.whatIsForex, VIDEOS.metatrader]} />

        <section>
          <div className="container prose-block">
            <h2>How a Dubai class uses this syllabus</h2>
            <p>
              The lists above are the topics, in teaching order. A class is the same list with someone watching your chart. Group cohorts share one time. A private lesson uses the hour you can keep. Both include live trading sessions, in person in Dubai, UAE, and online across the UAE. The academy is open 24/7. Private and group training starts from AED 2,000. The programme for your experience is confirmed when you <Link href="/contact">enquire</Link>.
            </p>
            <p>
              Read the concepts before you sit the hour. <Link href="/blog-currency-pairs-uae">Currency pairs</Link> is the quote the first candles sit on. <Link href="/blog-smart-money-concepts">Smart money concepts</Link> explains liquidity, imbalance, and order blocks in plain language. <Link href="/blog-forex-economic-calendar-dubai">The economic calendar in Dubai time</Link> is the diary for scheduled releases, which the advanced track picks up after structure. <Link href="/blog-forex-classes-working-professionals-dubai">Forex classes for working professionals</Link> is for people fitting that hour around a job in Dubai. <Link href="/blog-demo-vs-live-mt5-uae">Demo versus live on MT5</Link> is what to do on the platform between classes. The full article list is the <Link href="/blog">blog</Link>. What happens once you are in the hour is <Link href="/blog-live-forex-trading-session-dubai">a live forex session in Dubai</Link>. Students in Ajman, Ras Al Khaimah, Fujairah, or Umm Al Quwain can read <Link href="/blog-forex-classes-ajman-ras-al-khaimah">forex classes in the northern emirates</Link> before they choose online or a Dubai visit.
            </p>
            <p>
              Abu Dhabi students use the same two tracks. The drive, and the online alternative, are on the <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link>. Google reviews stay on Google. The <Link href="/success-stories">reviews page</Link> says how to read them, and it does not invent quotes. The in-person school page is <Link href="/forex-training-academy-dubai">forex training academy Dubai</Link>. Study from another emirate is <Link href="/forex-training-academy-uae">forex training academy UAE</Link>.
            </p>

            <h2>What the basic track is teaching, line by line</h2>
            <p>
              The cards above are the order. This is what each basic line is for, so you can tell whether you already have it. The advanced list assumes these lines are familiar.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Line on the track</th>
                    <th>What you should be able to do</th>
                    <th>Read this first</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Basics of forex</td>
                    <td>Explain a pair, a pip, and why the dirham&apos;s dollar peg makes USD pairs familiar.</td>
                    <td><Link href="/blog-currency-pairs-uae">Currency pairs</Link></td>
                  </tr>
                  <tr>
                    <td>Candlestick patterns</td>
                    <td>Say what one candle did: open, high, low, close, and whether the body or the wick matters.</td>
                    <td><Link href="/blog-candlestick-patterns">Candlesticks</Link></td>
                  </tr>
                  <tr>
                    <td>HA pattern strategy</td>
                    <td>Use Heikin Ashi as a smoother view of the same price, after you can read a normal candle.</td>
                    <td><Link href="/blog-forex-course-dubai-beginners">Beginner course guide</Link></td>
                  </tr>
                  <tr>
                    <td>Market structure</td>
                    <td>Point at the last two swing highs and the last two swing lows, and say whether that is a trend or a range.</td>
                    <td><Link href="/blog-market-structure">Market structure</Link></td>
                  </tr>
                  <tr>
                    <td>Orders placed by smart money, and imbalance</td>
                    <td>Mark one swing first. Then look for one sweep or one gap. The vocabulary comes after the swing.</td>
                    <td><Link href="/blog-smart-money-concepts">Smart money concepts</Link></td>
                  </tr>
                  <tr>
                    <td>Indicators, and the G.C. strategy</td>
                    <td>Treat an indicator as a second look at the structure, taught on the chart in class. The public notes do not reprint the method as a formula.</td>
                    <td><Link href="/blog-forex-trading-courses-dubai">How to read a syllabus</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The cost of acting on any of those marks, the spread and the pip value in dirhams, is <Link href="/blog-forex-spreads-swaps-pip-value-uae">spreads, swaps, and pip value</Link>. The margin the platform holds back is <Link href="/blog-forex-leverage-margin-mt5-uae">leverage and margin on MT5</Link>. How much of the account to risk is <Link href="/blog-risk-management">risk per trade</Link>.
            </p>

            <h2>Investing and stock trading classes near me</h2>
            <p>
              A map search for investing classes near me, or for stock trading classes near me, often lands on a forex academy. This is what is actually taught here.
            </p>
            <p>
              The published syllabus is forex: Basic to Intermediate, then Advanced Institutional Strategies. Practical sessions run on MetaTrader 5 with StarTrader, regulated by the UAE Securities and Commodities Authority. When you name a share, an index, or gold, the same live hour can be spent on that symbol. You open the broker account yourself. The course fee and the trading balance are separate. The academy does not publish a list of shares to buy, and it does not choose a ticker for you in an article.
            </p>
            <p>
              Near me, for this academy, means in person in Dubai, UAE, or live online across the UAE on Gulf Standard Time. The location published on this site is Dubai, UAE. Ask for directions once a time is agreed. A class about salary, bills, or retirement saving is a different subject. That search is <Link href="/blog-personal-finance-classes-near-me-dubai">personal finance classes near me in Dubai</Link>. The chart version of a share, an index, or gold is <Link href="/blog-stock-trading-classes-near-me-dubai">stock trading classes near me in Dubai</Link> and the <Link href="/stock-market-course-dubai">stock market course</Link>. The first weeks of that work are <Link href="/blog-stock-market-course-dubai-first-weeks">the first weeks of a stock market course</Link>. <Link href="/blog-investing-classes-near-me-dubai">Investing classes near me in Dubai</Link> sorts the map result into forex, stocks, and gold before you enquire.
            </p>

            <h2>Trading classes in Dubai</h2>
            <p>
              A trading class here is a live hour. You sit with a group on the shared syllabus, or you book a private lesson on your own chart. The classroom is in Dubai, UAE. The same hour is taught online across the UAE on Gulf Standard Time. Forex is the course. A share, an index, or gold is marked on MetaTrader 5 when that is the symbol you bring. That version of the offer is the <Link href="/stock-market-course-dubai">stock market course in Dubai</Link>, and the near-me note is <Link href="/blog-stock-trading-classes-near-me-dubai">stock trading classes near me in Dubai</Link>.
            </p>
            <p>
              Read three short notes before the first ticket. <Link href="/blog-start-forex-trading-uae-mt5">How to start with MT5</Link> is the install. <Link href="/blog-mt5-order-ticket-dubai">The MT5 order ticket</Link> is the window the hour will point at. <Link href="/blog-private-vs-group-forex-classes-dubai">Private versus group</Link> is the choice of room. The booking rules, including what a lesson is, are on the <Link href="/terms">terms page</Link>. The message itself goes to <Link href="/contact">contact</Link>.
            </p>

            <h2>Who should start on which track</h2>
            <p>
              Basic to Intermediate is the forex education most people in the UAE need first. You can be new to charts. You do not need a broker account on day one. The hour is spent on how pairs are quoted, how a candle is read, and how swing highs and lows describe structure. Smart money ideas appear on this track only after that base, as orders and imbalance, not as a separate product.
            </p>
            <p>
              Advanced Institutional Strategies assumes you can already point at a swing. It adds fundamental analysis, market profile, volume with smart money concepts, Fibonacci, risk and psychology, and bot-trading concepts. Lifetime WhatsApp with the instructor after the course belongs to this track. If the swing is still unclear, booking the advanced track to save time usually means paying to hear the beginner lessons inside an advanced hour.
            </p>
            <p>
              A group class follows that shared list. A private lesson can use the same list on your chart, or review trades you already take. The written version of a private coaching plan is <Link href="/blog-personal-forex-coaching-uae">personal forex coaching in the UAE</Link>. What to write down after a trade is <Link href="/blog-forex-trading-plan-uae">a trading plan and journal</Link>. Neither document replaces the live class. To start on MetaTrader 5 you still need the platform and an account with a trusted broker such as{" "}
              <a href={STARTRADER_LIVE_URL} target="_blank" rel="sponsored noopener noreferrer">
                StarTrader
              </a>
              . Practical sessions at the academy use that broker, which is regulated by the UAE Securities and Commodities Authority. The course fee and the broker balance are separate.
            </p>

            <h2>A class week in Dubai and the United Arab Emirates</h2>
            <p>
              The UAE work week for many private-sector jobs runs Sunday to Thursday. A group cohort uses one shared time on Gulf Standard Time, UTC+4, which does not change in summer. A private lesson can use an hour you can keep. Neither format is a recording. If you live in Dubai, the room is in Dubai, UAE. If you live in another emirate, the same tracks are taught online. Abu Dhabi students should read the <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link> before they assume the drive is required.
            </p>
            <p>
              Read one article before the first hour so the class is spent on your chart. The <Link href="/blog">forex blog</Link> is the index. <Link href="/blog-prepare-group-forex-class-dubai">How to prepare for a group class</Link> is the homework for a shared hour. Google reviews stay on Google. The <Link href="/success-stories">reviews page</Link> says how to read the 5.0 listing. To book, use <Link href="/contact">contact</Link> or WhatsApp +971 55 904 7030, and name the track, the format, and Dubai or online. The six lines to fill in before you pay are on <Link href="/why-choose-us">the enrolment checklist</Link>. Abu Dhabi students should use the <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link> for the drive or the online seat.
            </p>
            <BookDemoWhatsApp message="Hi, I finished the courses page (/courses) at Equity Fin Academy and would like to book a free demo class." />
          </div>
        </section>

        <ClosingCtaFaq heading="Ask about the next course hour." />

        <section className="tight">
          <div className="container">
            <RelatedTraining current="/courses" />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
