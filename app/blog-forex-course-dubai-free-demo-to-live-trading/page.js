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
import BookDemoWhatsApp from "../components/BookDemoWhatsApp";

const path = "/blog-forex-course-dubai-free-demo-to-live-trading";
const headline = "Forex Course in Dubai: From Your Free Demo Class to Confident Live Trading";
const description =
  "What happens in a free forex demo class in Dubai, how private and group seats differ, how scheduling works, and training from AED 2,000.";

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");

export const metadata = pageMetadata({
  title: "Forex Course Dubai: Free Demo to Live Trading",
  description,
  keywords:
    "forex course Dubai, free demo forex class Dubai, forex trading course Dubai, private forex classes Dubai, group forex classes Dubai, live trading Dubai",
  path,
  type: "article",
});

const postSchema = articleSchema({
  headline,
  description,
  path,
  datePublished: "2026-12-21",
  dateModified: "2027-01-02",
  type: "BlogPosting",
});

const postFaq = [
  {
    q: "What happens in a free demo class for a forex course in Dubai?",
    text: "You sit with Gopi Chandran, founder and lead mentor of Equity Fin Academy, on a live MetaTrader 5 chart. The hour can be private one-to-one or a small group, in Dubai, UAE, or online. You bring one symbol and one question. You leave knowing whether the teaching looked at your chart. The demo class is free. Training, if you continue, starts from AED 2,000.",
  },
  {
    q: "Should I book the demo as private or as a group?",
    text: "Book private if the question is personal, or if a balance cannot be said in a group. Book a group if you want candles and structure in a shared order. Both use the same two tracks. Say which seat you mean when you write on WhatsApp at +971 55 904 7030.",
  },
  {
    q: "When can I attend, and how is the time confirmed?",
    text: "Classes use Gulf Standard Time. A Sunday-to-Thursday week can use a weekday evening, a weekend review, or an online seat. The academy is open 24/7. The hour is confirmed on WhatsApp after you send a name, a UAE mobile, and a time you can keep.",
  },
  {
    q: "What does a forex course in Dubai cost after the free demo?",
    text: "Training starts from AED 2,000. The figure for a private hour or a group seat is quoted in AED when you name the format. The demo class is free. The course fee and any broker balance are separate. You open any trading account yourself.",
  },
];

export default function ForexCourseDemoToLivePost() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={faqPageSchema(postFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Free Demo to Live Trading", path },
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
              <span className="current">Free Demo to Live Trading</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">FOREX COURSE · DUBAI, UAE</span>
              <h1>{headline}</h1>
              <AuthorByline detail="21 Dec 2026 · updated 30 Dec 2026 · 12 min read" />
              <BookDemoWhatsApp message="Hi, I read your forex course Dubai guide from free demo to live trading on equityfinacademy.com and would like to book a free demo class." />

              <p>
                A search for a forex course in Dubai often stops at the same question. What actually happens if I
                book the free demo, and how do I get from that hour to live trading I can repeat? This note is the
                walkthrough. It is written for someone who has not yet sat in the room, or who sat once and wants
                the next step named.
              </p>
              <p>
                Equity Fin Academy is a forex training academy in Dubai, UAE, led by{" "}
                <Link href="/gopi-chandran">Gopi Chandran</Link>. He holds a UAE trading licence. He worked in
                financial institutions, and now trades full time and teaches students. The two tracks are on{" "}
                <Link href="/courses">forex courses in Dubai</Link>. The school checklist is{" "}
                <Link href="/best-forex-academy-dubai">how to choose the best forex academy in Dubai</Link>.
                Training starts from AED 2,000. The demo class is free. WhatsApp is +971 55 904 7030.
              </p>

              <h2>Step 1: decide what the demo is for</h2>
              <p>
                The demo is one sitting. It is not a shortened course, and it is not a sales evening with a chart
                in the background. You are there to hear how Gopi Chandran teaches, to see MetaTrader 5 opened on
                a live chart, and to ask whether the next seat should be private or a group. If you already know
                the numbers cannot be said aloud, book the demo as private. The room for that case is{" "}
                <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">
                  private or group, when the numbers stay private
                </Link>
                .
              </p>
              <p>
                Bring one symbol and one question. Leave the rest of the watchlist for later. If you watch a
                currency, gold, and a share, choose the chart in{" "}
                <Link href="/blog-one-symbol-private-forex-hour-dubai">one symbol for a private forex hour</Link>.
                Currency an Abu Dhabi professional may already live with, before a trading account, is{" "}
                <Link href="/blog-currency-exposure-abu-dhabi-professionals">
                  currency exposure for Abu Dhabi professionals
                </Link>
                .
              </p>

              <h2>Step 2: book the hour in four lines</h2>
              <p>
                Use WhatsApp, the <Link href="/free-demo">free demo page</Link>, or the{" "}
                <Link href="/contact">contact page</Link>. Four lines are enough.
              </p>
              <ol className="guide-list">
                <li>
                  <strong>Name and UAE mobile.</strong> The academy confirms the hour on WhatsApp.
                </li>
                <li>
                  <strong>Private or group.</strong> Optional on the form. Useful if you already know.
                </li>
                <li>
                  <strong>Dubai or online.</strong> In-person classes are in Dubai, UAE. Online covers Abu Dhabi,
                  Sharjah, and anyone in Dubai who would rather stay at the desk.
                </li>
                <li>
                  <strong>A time you can keep.</strong> Gulf Standard Time. A weekday evening, a Saturday review,
                  or another hour the diary can hold. The academy is open 24/7.
                </li>
              </ol>
              <p>
                From Saturday morning until Monday morning, UAE time, the forex market is shut, so a weekend hour
                can review a chart. It is not a live London open. Say that if the weekend is the only seat you can
                keep.
              </p>

              <h2>Step 3: what the free demo contains</h2>
              <p>
                The mentor opens the platform. You see the symbol, the timeframe, and the mark. If you are new,
                the sitting stays on vocabulary and one candle. If you already trade, the sitting stays on the
                question you sent. Either way, the hour should look at your chart, not at a slide you could have
                watched alone.
              </p>
              <p>
                A private demo is one student. The agenda of a later paid sitting is{" "}
                <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
                A group demo follows the shared order: fundamentals, candles, then structure. What to bring to a
                first private sitting, once you book one, is{" "}
                <Link href="/blog-first-private-forex-lesson-dubai">the first private forex lesson in Dubai</Link>.
              </p>
              <p>
                You do not need a live account for the demo. A practice chart is enough to see how a level is
                marked. Demo versus live on the platform, after you have a seat, is{" "}
                <Link href="/blog-demo-vs-live-mt5-uae">demo versus live on MT5</Link>. Installing the platform
                before the hour is{" "}
                <Link href="/blog-start-forex-trading-uae-mt5">how to start with MT5</Link>.
              </p>

              <PostCta path={path} placement="mid" />

              <h2>Step 4: choose private, group, or both</h2>
              <div className="table-wrap">
                <table>
                  <caption>Private and group seats after a free demo</caption>
                  <thead>
                    <tr>
                      <th>Seat</th>
                      <th>Use it when</th>
                      <th>What the hour is</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Private one-to-one</td>
                      <td>The chart, the question, or the numbers should stay between you and the mentor.</td>
                      <td>Your symbol, your question, live on MetaTrader 5.</td>
                    </tr>
                    <tr>
                      <td>Small group</td>
                      <td>You want candles, structure, and the later topics in a shared order.</td>
                      <td>Basic to Intermediate, or Advanced Institutional Strategies, with other students.</td>
                    </tr>
                    <tr>
                      <td>Both, in the same month</td>
                      <td>The group teaches the order, and a private hour reviews your chart.</td>
                      <td>
                        Two bookings, one syllabus. The month is{" "}
                        <Link href="/blog-private-and-group-forex-classes-dubai">private and group classes used together</Link>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The longer comparison is{" "}
                <Link href="/blog-private-vs-group-forex-classes-dubai">private versus group forex classes in Dubai</Link>.
                Neither seat is a chat thread renamed as mentoring. Both start from AED 2,000. The quote for the
                format you name comes back in AED when you enquire.
              </p>

              <h2>Step 5: from the demo to a live ticket you can repeat</h2>
              <p>
                Confident live trading, in this academy, means you can open the platform, mark the level, write
                the plan, and place the order against that plan. It does not mean a result on an account. The
                first live tickets stay small in scope: one symbol, one timeframe, one reason. The fields on the
                ticket are in <Link href="/blog-mt5-order-ticket-dubai">the MT5 order ticket</Link>.
              </p>
              <p>
                After a few demo fills, a short weekly review is enough. Twenty-five minutes with the rows you
                already wrote is{" "}
                <Link href="/blog-forex-performance-review-dubai">a weekly forex performance review in Dubai</Link>.
                The file those rows live in is{" "}
                <Link href="/blog-trading-journal-system-dubai">a trading journal for busy professionals</Link>.
              </p>
              <p>
                You open any trading account yourself. Practical sessions can use StarTrader. The course fee and
                the broker balance are two transfers. You are not asked for a broker password. The English
                recording below is a preview of opening an account and using MetaTrader 5. It is not the demo
                class.
              </p>

              <h2>Scheduling and the fee, in one place</h2>
              <p>
                Training starts from AED 2,000. The demo class is free. A private hour can sit on a weekday
                evening or move online when the diary changes. A group class follows the shared list at a time you
                can keep. Say which seat you mean so the reply quotes that seat. WhatsApp{" "}
                <a href="https://wa.me/971559047030" target="_blank" rel="noopener noreferrer">
                  +971 55 904 7030
                </a>{" "}
                or use the <Link href="/contact">contact page</Link>. The classroom is in Dubai, UAE. Ask for
                directions after a time is agreed.
              </p>
              <p>
                If you are still choosing the teacher, use{" "}
                <Link href="/blog-evaluate-private-forex-mentor-dubai">how to evaluate a private forex mentor in Dubai</Link>{" "}
                and the <Link href="/gopi-chandran">mentor profile</Link>. The first 90 days, if you are still new
                to a candle, are{" "}
                <Link href="/blog-forex-course-beginners-first-90-days-dubai">a beginner forex course as a 90-day calendar</Link>.
                A first-month plan for a forex trading course across the UAE is{" "}
                <Link href="/blog-forex-trading-course-uae-professionals">a forex trading course for UAE professionals</Link>.
              </p>

              <h2>Questions before you book the demo</h2>
              <FaqList items={postFaq} />
              <AcademyLinks lead="The classes this demo can lead into are the" />
              <PostCta path={path} />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.howToStart, VIDEOS.metatrader]}
          englishVideos={mt5English ? [mt5English] : []}
          title="Watch MetaTrader 5 before the demo"
          intro="The English recording, from Equity Global English, walks through a broker account and MetaTrader 5. Malayalam recordings from the Equity Global channel are on the Malayalam tab. They are a preview of the platform, not a substitute for a free demo class in Dubai, UAE."
        />
      </main>

      <Footer />
    </>
  );
}
