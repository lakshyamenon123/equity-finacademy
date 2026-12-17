import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import YouTubeSection from "../components/YouTubeSection";
import AcademyLinks from "../components/AcademyLinks";
import FaqList from "../components/FaqList";
import Link from "next/link";
import AuthorByline from "../components/AuthorByline";
import { pageMetadata } from "../lib/seo";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "../lib/schema";
import { ENGLISH_VIDEOS, VIDEOS } from "../lib/videos";
import PostCta from "../components/PostCta";

const path = "/blog-q1-2027-forex-learning-roadmap-dubai-executives";
const headline = "A Q1 2027 Forex Learning Roadmap for Dubai Executives";
const description =
  "A January to March 2027 forex learning plan for Dubai executives: one symbol, a private hour or a group, and a review in March. Free demo. From AED 1,500.";

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");

export const metadata = pageMetadata({
  title: "Q1 2027 Forex Learning Roadmap for Dubai Executives",
  description,
  keywords:
    "forex course Dubai, best forex training academy UAE, executive forex mentorship Dubai, private forex mentor Dubai, forex learning plan Dubai",
  path,
  type: "article",
});

const postSchema = articleSchema({
  headline,
  description,
  path,
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  type: "BlogPosting",
});

const roadmapFaq = [
  {
    q: "Is this roadmap a second course at Equity Fin Academy?",
    text: "No. Q1 2027 is a calendar for a working week. The published courses stay Basic to Intermediate and Advanced Institutional Strategies, taught by Gopi Chandran at Equity Fin Academy in Dubai, UAE. Private one-to-one or a small group, in the classroom or online. Training starts from AED 1,500. The demo class is free.",
  },
  {
    q: "I can keep only one private hour in a month. Does the quarter still work?",
    text: "Yes, if you name that cadence in January and keep it. The other weeks are a short review of the same symbol, or a blank. Do not book three formats in March to replace the weeks you already missed. WhatsApp +971 55 904 7030 and say the hours you can actually keep.",
  },
  {
    q: "Does the roadmap tell me how much capital to trade?",
    text: "No. You write a learning amount, or you write zero, before a class looks at a chart. Company cash stays in the company. Equity Fin Academy teaches the chart. It does not choose the amount and it does not manage a portfolio. The fee is quoted in AED when you enquire.",
  },
];

export default function Q1RoadmapPost() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={faqPageSchema(roadmapFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Q1 2027 Roadmap", path },
        ])}
      />
      <Header active="blog" />

      <main>
        <section className="tight">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <Link href="/blog">Blog</Link>
              <span className="sep">/</span>
              <span className="current">Q1 2027 Roadmap</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">Q1 2027 · DUBAI, UAE</span>
              <h1>{headline}</h1>
              <AuthorByline detail="17 Dec 2026 · 12 min read" />

              <p>
                This note is a quarter, written on 17 December 2026 for executives who want January, February, and
                March 2027 to contain forex study without inventing a second job. It is not a weekly diary. How one
                week places a single hour is{" "}
                <Link href="/blog-executive-forex-study-schedule-dubai">
                  how to fit forex learning around a busy executive schedule
                </Link>
                . A first 90 days for someone who is still new to a candle is{" "}
                <Link href="/blog-forex-course-beginners-first-90-days-dubai">
                  a beginner forex course as a 90-day calendar
                </Link>
                . Stay here if you already have a Sunday-to-Thursday week in Dubai or Abu Dhabi and you want the three
                months in order.
              </p>
              <p>
                Equity Fin Academy is a forex training academy in Dubai, UAE, led by{" "}
                <Link href="/gopi-chandran">Gopi Chandran</Link>. He holds a UAE trading licence. He worked in financial
                institutions, and now trades full time and teaches students. Classes are private one-to-one or a small
                group, in person in Dubai, UAE, and live online across the UAE on Gulf Standard Time. Training starts
                from AED 1,500. The demo class is free. The school checklist, if you are still comparing academies, is{" "}
                <Link href="/best-forex-academy-dubai">how to choose the best forex academy in Dubai</Link>. The person
                in the hour is described on <Link href="/forex-mentorship-dubai">forex mentorship in Dubai</Link>.
              </p>

              <h2>Before January: four lines, then stop</h2>
              <p>
                Write these in the last week of December, or on the first quiet evening of January. They are the
                brief the quarter uses. They are not a portfolio decision.
              </p>
              <ol className="guide-list">
                <li>
                  <strong>One symbol.</strong> A pair, gold, or a share you will actually open. If the chart is already
                  XAUUSD, the mentor test for that symbol is{" "}
                  <Link href="/blog-choose-forex-mentor-gold-xauusd-dubai">
                    how to choose a forex mentor in Dubai for gold
                  </Link>
                  . If you watch several markets, choose the one the hour will open in{" "}
                  <Link href="/blog-one-symbol-private-forex-hour-dubai">one symbol for a private forex hour</Link>.
                </li>
                <li>
                  <strong>A learning amount, or zero.</strong> Living costs stay out. Capital an adviser already runs
                  stays out. Company cash stays in the company. The three lines are{" "}
                  <Link href="/blog-personal-capital-map-before-forex-dubai">a personal capital map</Link>. Abu Dhabi
                  readers who already live with more than one currency should finish{" "}
                  <Link href="/blog-currency-exposure-abu-dhabi-professionals">
                    currency exposure for Abu Dhabi professionals
                  </Link>{" "}
                  before they call a practice account a hedge.
                </li>
                <li>
                  <strong>One file.</strong> Five columns a short evening can finish: when, demo or live, symbol,
                  whether you followed the plan, and one sentence. The system is{" "}
                  <Link href="/blog-trading-journal-system-dubai">a trading journal for busy professionals in Dubai</Link>.
                </li>
                <li>
                  <strong>Private or group.</strong> A balance, an employer, or family capital that cannot be said
                  aloud belongs in a private hour. A shared chart can stay in the group. The room is{" "}
                  <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">
                    private or group, when the numbers stay private
                  </Link>
                  . The topic order for either room is on <Link href="/courses">courses</Link>.
                </li>
              </ol>

              <h2>January: see the teaching, then hold one hour</h2>
              <p>
                Book a <Link href="/free-demo">free demo class</Link> in the first half of January if you have not
                heard Gopi Chandran teach. Bring the symbol and one question. Leave with a yes or a no on whether the
                hour looked at your chart. The agenda of a paid sitting, once you want one, is{" "}
                <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
              </p>
              <p>
                Hold one taught hour in the second half of the month, in the classroom in Dubai, UAE, or online on
                Gulf Standard Time. Downtown, Business Bay, DIFC, the Marina, Palm Jumeirah, and Abu Dhabi do not get
                a different syllabus. They change only whether you can reach the room. If the drive is the part you
                cannot add, write online. Do not add a second symbol because January felt short.
              </p>

              <PostCta path={path} placement="mid" />

              <h2>February: keep the cadence you named</h2>
              <p>
                February is the month the diary tries to erase. A board week, a trip, a school half-term. The rule is
                the one you wrote in January. One private hour a week, one private hour a fortnight, or the group
                evening you can actually attend. The weeks you miss are blank. They are not stored up as a double
                session in March.
              </p>
              <p>
                Each taught hour still opens the same symbol and one new question. After it, twelve minutes in the
                journal is enough. If a scheduled release falls on the hour you already booked, read{" "}
                <Link href="/blog-forex-news-day-private-hour-dubai">a private hour on a news day</Link> before you
                move the time in a panic. The market clock stays Gulf Standard Time.
              </p>

              <h2>March: decide the next quarter in one sitting</h2>
              <p>
                Use the last private hour of March, or the last group class you will attend, for a review rather than
                a new method. Four counts are enough. How many weeks the symbol was opened. How many weeks were blank.
                Whether the file can be found in a minute. Whether the next question is still personal. Then choose
                one of three seats for April: another private hour, the group, or neither.
              </p>
              <p>
                Neither is an allowed answer. A quarter that was mostly blank is a fact about the diary, not a reason
                to buy a longer package to make the file look serious. If you want the hour watched with you, send the
                symbol, Dubai or online, and two times you can keep. Ask for the fee in AED. WhatsApp{" "}
                <a href="https://wa.me/971559047030" target="_blank" rel="noopener noreferrer">
                  +971 55 904 7030
                </a>{" "}
                or use the <Link href="/contact">contact page</Link>. The academy is open 24/7.
              </p>

              <h2>What the quarter does not decide</h2>
              <p>
                It does not move company cash. It does not replace an adviser who already runs capital. It does not
                pick a broker for you. Practical sessions use MetaTrader 5. You open any trading account yourself. The
                course fee, from AED 1,500, is paid for teaching and stays separate from a broker balance. The English
                recording below is a preview of the platform. It is not the January hour.
              </p>
              <p>
                Readers who want the mentor test before they put the quarter on a calendar should use{" "}
                <Link href="/blog-evaluate-private-forex-mentor-dubai">how to evaluate a private forex mentor in Dubai</Link>{" "}
                and the <Link href="/gopi-chandran">mentor profile</Link>. The classroom remains in Dubai, UAE. Ask for
                directions on WhatsApp after a time is agreed.
              </p>

              <h2>Questions about the quarter</h2>
              <FaqList items={roadmapFaq} />
              <AcademyLinks lead="The classes this quarter can book are the" />
              <PostCta path={path} />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.howToStart, VIDEOS.metatrader]}
          englishVideos={mt5English ? [mt5English] : []}
          title="Watch the platform before January"
          intro="The English recording, from Equity Global English, walks through a broker account and MetaTrader 5. Malayalam recordings from the Equity Global channel are on the Malayalam tab. They are a preview of how a topic is explained, not a substitute for a private hour or a group class in Dubai, UAE."
        />
      </main>

      <Footer />
    </>
  );
}
