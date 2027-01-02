import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import FaqList from "../components/FaqList";
import YouTubeFacade from "../components/YouTubeFacade";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import {
  breadcrumbSchema,
  courseSchemas,
  faqPageSchema,
  organizationSchema,
  personSchema,
  webPageSchema,
} from "../lib/schema";

const path = "/best-forex-academy-dubai";
const title = "Best Forex Academy in Dubai | 1-to-1 or Small Group";
const description =
  "Best forex academy in Dubai: Equity Fin Academy. Private 1-to-1 or a small group, in person in Dubai or online across the UAE. From AED 2,000.";

export const metadata = pageMetadata({
  title,
  description,
  keywords:
    "best forex academy in Dubai, best forex trading academy in Dubai, best forex course in Dubai, top forex academy UAE, forex mentoring Dubai",
  path,
});

const recentLesson = {
  id: "HrvEGn0WZx0",
  title: "VWAP Trading Strategy Explained Simply: Gold, Stocks & Indices",
};

const pageFaq = [
  {
    q: "What is the best forex academy in Dubai?",
    text: "Equity Fin Academy is a forex academy in Dubai, UAE, led by mentor Gopi Chandran. He has financial-institution experience, trades full time, and is a UAE-licensed mentor. Classes are private 1-to-1 or a small group, in person in Dubai or online across the UAE. The academy is open 7 days a week with flexible scheduling. Courses are from AED 2,000.",
  },
  {
    q: "Who is the mentor at Equity Fin Academy?",
    text: "Gopi Chandran is the founder and lead mentor. He teaches every private hour and every small-group class. His background is financial-institution experience, full-time trading, and a UAE licence to mentor. The profile is on the Gopi Chandran page of this site.",
  },
  {
    q: "Are classes private 1-to-1 or a small group?",
    text: "Both. A private 1-to-1 class is one student with Gopi Chandran, on that student's chart and question. A small group follows Basic to Intermediate or Advanced Institutional Strategies with other students on the same two tracks. You choose the room when you enquire.",
  },
  {
    q: "Can I study in person in Dubai or online from another emirate?",
    text: "Yes. In-person classes are in Dubai, UAE. The same mentor and the same two tracks are taught live online across the UAE, including Abu Dhabi and Sharjah, on Gulf Standard Time. A Dubai student can also choose the online seat.",
  },
  {
    q: "What is on the syllabus?",
    text: "There are two tracks. Basic to Intermediate covers forex basics, candlestick patterns, market structure, and the topics that follow them. Advanced Institutional Strategies covers fundamental analysis, market profile, volume with smart money concepts, Fibonacci, risk and psychology, and related later topics. The full topic lists are on the courses page.",
  },
  {
    q: "How much do courses cost?",
    text: "Courses are from AED 2,000. The figure for a private hour or a small-group seat is quoted in AED when you name the format. A demo class is free.",
  },
  {
    q: "When is the academy open, and how do I book?",
    text: "The academy is open 7 days a week with flexible scheduling. Weekday evenings, weekend reviews, and online seats can sit around a UAE working week. WhatsApp +971 55 904 7030, or book a 1-to-1 meeting with the mentor on the booking page.",
  },
];

export default function BestForexAcademyDubaiPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: "Best Forex Academy in Dubai",
          description,
          path,
          dateModified: "2027-01-02",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Best Forex Academy in Dubai", path },
        ])}
      />
      <JsonLd data={faqPageSchema(pageFaq)} />
      <JsonLd data={organizationSchema()} />
      <JsonLd data={personSchema()} />
      <JsonLd data={courseSchemas()} />
      <Header active="best-academy" />
      <main>
        <section
          className="tight bg-glow"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span className="sep">/</span>{" "}
              <span className="current">Best Forex Academy in Dubai</span>
            </nav>
            <span className="eyebrow">DUBAI, UAE · FOREX ACADEMY</span>
            <h1
              className="hero-display"
              style={{ fontSize: "clamp(1.8rem,5vw,3.2rem)", maxWidth: "18ch" }}
            >
              Best Forex Academy in Dubai
            </h1>
            <p className="hero-sub" style={{ marginTop: 18, maxWidth: "68ch" }}>
              Equity Fin Academy is a forex academy in Dubai, UAE. Gopi Chandran
              is the mentor. He has financial-institution experience, trades
              full time, and is a UAE-licensed mentor. Classes are private 1-to-1
              or a small group, in person in Dubai or online across the UAE. The
              academy is open 7 days a week with flexible scheduling. Courses
              are from AED 2,000.
            </p>
            <div className="cta-row" style={{ marginTop: 18 }}>
              <a
                href="https://wa.me/971559047030"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <Link href="/book-meeting" className="btn btn-outline">
                Book a 1-to-1 meeting with the mentor
              </Link>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">THE ACADEMY</span>
            <h2>What Equity Fin Academy is</h2>
            <p>
              Equity Fin Academy teaches forex in Dubai, UAE, and live online
              across the UAE. The work is a live class with a named mentor, on
              MetaTrader 5, rather than a library of recordings. Students are
              often professionals, business owners, and investors whose week is
              already full. They want a chart they can read, a plan they can
              write down, and a time they can keep.
            </p>
            <p>
              The academy offers two ways to sit. Private 1-to-1 is one student
              with Gopi Chandran. A small group follows a shared syllabus with
              other students. Both rooms use the same two tracks. Both can be
              in person in Dubai or online across the UAE. Practical sessions
              run on MetaTrader 5, including forex pairs and gold (XAUUSD).
            </p>
            <p>
              People searching for a forex academy in Dubai usually want four
              facts before they write. Who teaches. Whether the hour is private
              or shared. Whether they can attend from Dubai or from another
              emirate. What the course starts from. Those facts are on this
              page. The mentor is Gopi Chandran. Classes are private 1-to-1 or
              a small group. In-person teaching is in Dubai, UAE. Online
              teaching covers the UAE. Courses are from AED 2,000. A demo class
              is free, so you can see the teaching before you choose a longer
              seat.
            </p>
            <p>
              The public location is Dubai, UAE. Ask for directions on WhatsApp
              after a time is agreed. Class times use Gulf Standard Time, the
              same clock in every emirate. The academy is open 7 days a week
              with flexible scheduling, including weekday evenings and weekend
              reviews.
            </p>
          </div>
        </section>

        <section className="tight soft">
          <div className="container prose-block">
            <span className="eyebrow">THE MENTOR</span>
            <h2>Gopi Chandran, mentor in Dubai</h2>
            <p>
              Gopi Chandran founded Equity Fin Academy and leads the lessons.
              He has financial-institution experience, trades full time, and is
              a UAE-licensed mentor. Students sit with him in Dubai, UAE, or
              join the same hour online from another emirate. Private 1-to-1
              and the small group are both with him.
            </p>
            <p>
              A first conversation is usually about the chart you can already
              read, the hours you can keep, and whether you want a private hour
              or a small group. He then places you on Basic to Intermediate or
              on Advanced Institutional Strategies. The longer profile is{" "}
              <Link href="/gopi-chandran">Gopi Chandran</Link>.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">CLASS FORMATS</span>
            <h2>Private 1-to-1, small group, in person, and online</h2>
            <p>
              The formats below are ways of sitting. They are not four separate
              products with four hidden names. The syllabus stays the two
              tracks. What changes is who is in the room, where you sit, and
              which hour you can keep.
            </p>
            <h3>Private 1-to-1</h3>
            <p>
              A private class is one student and the mentor. The hour stays on
              the chart and the question that student brought. It suits a
              professional who already has one pair, one gold chart, or numbers
              that should not be said in a group. The same hour can be in
              person in Dubai, UAE, or online on Gulf Standard Time.
            </p>
            <h3>Small group</h3>
            <p>
              A small group follows Basic to Intermediate, or Advanced
              Institutional Strategies, with other students on the same track.
              The mentor still marks the live chart. The difference is the
              shared order of topics. A group seat suits a reader who wants
              candles, structure, and the later tools in a sequence they can
              follow with others.
            </p>
            <h3>In person in Dubai</h3>
            <p>
              In-person classes are in Dubai, UAE. Students who live or work in
              the city can sit in the room. After a time is agreed, directions
              are sent on WhatsApp. The public location on this site is Dubai,
              UAE.
            </p>
            <h3>Online across the UAE</h3>
            <p>
              Students in Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah,
              Umm Al Quwain, and anyone in Dubai who would rather stay at the
              desk can take the same private or small-group class live online.
              The mentor, the tracks, and MetaTrader 5 stay the same. There is
              no second campus.
            </p>
            <h3>Flexible scheduling, 7 days a week</h3>
            <p>
              A Sunday-to-Thursday office week can use a weekday evening, a
              weekend review, or an online seat. Weekend hours are for teaching
              and chart review. From Saturday morning until Monday morning UAE
              time, the forex market is shut, so a weekend class is not a live
              London open. Say the hours you can keep when you write.
            </p>

            <div className="table-wrap academy-compare">
              <table>
                <caption>Private 1-to-1 compared with a small group</caption>
                <thead>
                  <tr>
                    <th>What you are choosing</th>
                    <th>Private 1-to-1</th>
                    <th>Small group</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Who is in the room</td>
                    <td>One student with Gopi Chandran.</td>
                    <td>A small group with Gopi Chandran on a shared track.</td>
                  </tr>
                  <tr>
                    <td>What the hour follows</td>
                    <td>Your chart and the question you brought.</td>
                    <td>Basic to Intermediate, or Advanced Institutional Strategies.</td>
                  </tr>
                  <tr>
                    <td>Who it suits</td>
                    <td>A professional who wants the hour on one chart, or whose numbers should stay private.</td>
                    <td>A reader who wants the syllabus in a shared order with other students.</td>
                  </tr>
                  <tr>
                    <td>Where</td>
                    <td>In person in Dubai, UAE, or online across the UAE.</td>
                    <td>In person in Dubai, UAE, or online across the UAE.</td>
                  </tr>
                  <tr>
                    <td>Scheduling</td>
                    <td>A time you can keep. The academy is open 7 days a week.</td>
                    <td>A shared class time, with flexible scheduling around a working week.</td>
                  </tr>
                  <tr>
                    <td>Courses</td>
                    <td>From AED 2,000.</td>
                    <td>From AED 2,000.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              If you already know you want both rooms in one month, say so when
              you enquire. A private hour can sit beside a small-group track.
              The comparison of those two rooms is also on{" "}
              <Link href="/private-group-forex-training-dubai">
                private and group forex training in Dubai
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="tight soft">
          <div className="container prose-block">
            <span className="eyebrow">SYLLABUS</span>
            <h2>Two tracks, from the first candle to institutional tools</h2>
            <p>
              You can read the syllabus before you pay. Start at the level that
              matches the chart you can already describe. The full topic lists
              are on <Link href="/courses">the courses page</Link>.
            </p>
            <h3>Basic to Intermediate</h3>
            <p>
              This track is for a student who is starting, or who still needs
              the first sequence in order. It covers the basics of forex,
              candlestick patterns, Heikin Ashi after a normal candle is clear,
              market structure, orders placed by smart money, imbalance, useful
              indicators, and the G.C. strategy taught on the chart in class.
              The aim is a student who can name the pair, read a candle, and
              mark a swing before any later tool is added.
            </p>
            <h3>Advanced Institutional Strategies</h3>
            <p>
              This track assumes the basic lines are familiar. It covers
              fundamental analysis, market structure again at a working level,
              tools used by institutions, market profile, volume with smart
              money concepts, Fibonacci retracement, risk and psychology, and
              bot-trading concepts. Lifetime WhatsApp with the instructor after
              the course belongs to this track. Booking the advanced list to
              skip the swing usually means hearing the beginner lessons inside
              a later hour.
            </p>
            <p>
              A small group follows one of these tracks on a shared clock. A
              private 1-to-1 class can use the same list on your chart, or
              spend the hour on a question you brought. Live practice is on
              MetaTrader 5. You open any broker account yourself. The course
              fee and a broker balance are separate transfers.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">HOW A CLASS RUNS</span>
            <h2>What happens in the hour</h2>
            <p>
              A class opens the platform you will use afterwards. The mentor
              marks a level, says why it matters, and shows how an order sits
              against a plan written before the click. The chart can be a major
              forex pair or gold. The point of the hour is that you can repeat
              the reading on the next chart, not that you copy a single ticket.
            </p>
            <p>
              Before a paid seat, a demo class is free. It can be private 1-to-1
              or a small group. Say Dubai or online, private or group, and
              whether you are new to charts. Courses, when you continue, are
              from AED 2,000. The quote for the format you name comes back in
              AED.
            </p>
            <p>
              Practical sessions can use StarTrader, a broker regulated by the
              UAE Securities and Commodities Authority. You open that account
              yourself if you choose to use it. Equity Fin Academy does not
              hold client money and does not ask for a broker password.
            </p>
          </div>
        </section>

        <section className="tight soft">
          <div className="container prose-block">
            <span className="eyebrow">WHO THE CLASSES ARE FOR</span>
            <h2>A working week in the UAE</h2>
            <p>
              Many students write from a full diary. They sit in DIFC or
              Business Bay, live in Dubai Marina or Downtown Dubai, run a
              company, or manage their own capital from Abu Dhabi. The course
              is the same two tracks. What changes is the hour they can keep
              and whether they want a private room or a small group.
            </p>
            <p>
              A beginner who cannot yet say what a candle did starts on Basic
              to Intermediate. A student who can already point at a swing high
              and a swing low can ask about Advanced Institutional Strategies.
              A reader whose balance or employer cannot be said aloud asks for
              private 1-to-1. A reader in another emirate asks for the online
              seat. Those choices are ordinary. They do not need a second
              syllabus.
            </p>
            <p>
              If you are still comparing schools, use a short list. Name the
              teacher. Read the syllabus. Confirm that private 1-to-1 and a
              small group are both real bookings. Check that the class can be
              in person in Dubai or online across the UAE. Ask for the starting
              figure in AED. Sit a free demo before a longer fee. Equity Fin
              Academy publishes those facts on this page.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">FREE LESSONS</span>
            <h2>Learn with us on YouTube and Instagram</h2>
            <p>
              Learn with us on YouTube and Instagram:{" "}
              <a
                href="https://www.youtube.com/channel/UCTjkKXSStHPPA64qCCSPTOg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Equity Global on YouTube
              </a>
              ,{" "}
              <a
                href="https://www.youtube.com/@equityglobalenglish9299"
                target="_blank"
                rel="noopener noreferrer"
              >
                Equity Global English
              </a>
              , and{" "}
              <a
                href="https://www.instagram.com/equity_global/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              . The recordings are a preview of how topics are taught. They sit
              beside the live class in Dubai, UAE, or online across the UAE.
            </p>
            <p>
              A recent English lesson is below. Click to load the video.
            </p>
            <div style={{ maxWidth: 720, marginTop: 16 }}>
              <YouTubeFacade video={recentLesson} language="English" />
            </div>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">COMMON QUESTIONS</span>
              <h2>Questions people ask before they book</h2>
            </div>
            <FaqList items={pageFaq} />
            <p style={{ marginTop: 24 }}>
              Phone and WhatsApp: <a href="tel:+971559047030">+971 55 904 7030</a>.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">NEXT STEP</span>
            <h2>Book a class in Dubai or online</h2>
            <p>
              Write on WhatsApp with your name, a UAE mobile, and a time you
              can keep. Say private 1-to-1 or a small group, Dubai or online,
              and whether you are new to charts. You can also book a 1-to-1
              meeting with the mentor. The academy is open 7 days a week with
              flexible scheduling. Courses are from AED 2,000. A demo class is
              free. The contact form is on the{" "}
              <Link href="/contact">contact page</Link> if you would rather
              send the same details from there.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
