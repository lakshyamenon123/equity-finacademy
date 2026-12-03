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
import { whatsappHref } from "../lib/whatsapp";
import PostCta from "../components/PostCta";

const path = "/blog-forex-course-beginners-first-90-days-dubai";
const headline = "A Forex Course for Beginners in Dubai: What the First 90 Days Look Like";
const description =
  "The first 90 days of a beginner forex course in Dubai: one pair, a demo, then a decision. Group or private, in the room or online. From AED 1,500.";

const ninetyFaq = [
  {
    q: "Is ninety days enough to finish a beginner forex course in Dubai?",
    text: "Ninety days is a calendar for the first track, not a certificate and not a finished career. In that time a beginner can learn to read a quote, mark a swing on one pair, and keep a short note after each sitting. Some people need longer. The advanced track assumes you can already point at a swing. It is a poor use of the fee to book it in order to skip the quote.",
  },
  {
    q: "Do I have to be in Dubai for all ninety days?",
    text: "No. Classes are in person in Dubai, UAE, and live online across the UAE on Gulf Standard Time. A founder who travels can keep the same track on a screen. Say which evenings you can actually hold. A plan that needs a free morning you do not have will not survive the first month.",
  },
  {
    q: "What should I practise between classes?",
    text: "One pair, one timeframe, and one sentence after you close the platform. A demo account is the place for that practice. The first fortnight of installing MetaTrader 5 and placing no order is a separate note. This page starts once you have named the beginner track.",
  },
  {
    q: "When does a private hour belong in the first ninety days?",
    text: "A group cohort is enough while the topic is still the quote, the candle, and the swing. A private hour is useful when the group chart is not the pair you actually watch, or when a question has survived two classes without an answer. Name that question. Do not book a private hour to hear the same page faster.",
  },
];

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");
const whatsapp = whatsappHref(
  "Hi Gopi, I want the beginner forex track in Dubai. Please tell me what the first 90 days look like for a group class or a private hour, and quote the fee in AED."
);

export const metadata = pageMetadata({
  title: "Forex Course for Beginners in Dubai: First 90 Days",
  description,
  keywords:
    "forex course for beginners Dubai, first 90 days forex course UAE, beginner forex training Dubai, private forex mentorship beginners, forex classes Dubai executives",
  path,
  type: "article",
});

const postSchema = articleSchema({
  headline,
  description,
  path,
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  type: "BlogPosting",
});

export default function ForexBeginnersFirst90DaysPost() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={faqPageSchema(ninetyFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "First 90 Days", path },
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
              <span className="current">First 90 Days</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">BEGINNERS</span>
              <h1>{headline}</h1>
              <AuthorByline detail="3 Dec 2026 · 14 min read" />

              <p>
                Executives, founders, and investors in Dubai often ask what a beginner forex course looks like after the brochure. This page is the calendar: three blocks of about thirty days, on Gulf Standard Time. It is not a promise of income, and it does not hand you trades to copy. The classroom topics, written as a syllabus rather than as weeks, are on{" "}
                <Link href="/blog-forex-course-dubai-beginners">what beginners should expect in a Dubai forex course</Link>. The first fortnight of installing the platform, before you have a seat, is{" "}
                <Link href="/blog-how-to-start-forex-trading-dubai">how to start forex trading in Dubai</Link>. Stay here for the shape of the ninety days after you have named the beginner track.
              </p>
              <p>
                The teacher is <Link href="/gopi-chandran">Gopi Chandran</Link>. Classes are in person in Dubai, UAE, and live online across the UAE. Basic to Intermediate is the beginner track on the <Link href="/courses">courses page</Link>. Training starts from AED 1,500. The fee for a group seat or a private hour is quoted when you enquire. A <Link href="/free-demo">free demo</Link> is how you see one hour before that quote becomes a booking.
              </p>

              <h2>Days 1 to 30: one pair, and a sentence</h2>
              <p>
                The first month has one job. Learn what the numbers on a quote are, and leave with one sentence you could read a week later with the platform closed. Pick one pair before the first class. EUR/USD is a common choice because the class will recognise it. Gold can wait, even if that is the chart you already glance at. A second symbol in week one is how a busy person collects screenshots and learns nothing.
              </p>
              <p>
                In the room, or on the live link, the hour stays on that pair. You should be able to say which currency is the base, what a candle&apos;s high and low are, and where the last swing high and swing low sit. If you cannot point at them, that is the lesson. It is not a reason to ask for a strategy name. How a pair is quoted is{" "}
                <Link href="/blog-currency-pairs-uae">currency pairs for learners in the UAE</Link>. What a candle is, before a catalogue of pattern names, is{" "}
                <Link href="/blog-candlestick-patterns">candlestick patterns</Link>.
              </p>
              <p>
                Between classes, use a demo. The point of the demo in this month is repetition, not a score. Open the same pair, mark the same two swings, and write one sentence. Place an order when the class has shown you the ticket, with the stop chosen before the click. What that window contains is{" "}
                <Link href="/blog-mt5-order-ticket-dubai">the MetaTrader 5 order ticket</Link>. What a demo will not show you is{" "}
                <Link href="/blog-demo-vs-live-mt5-uae">demo versus live on MT5</Link>. A live account is a separate decision, and it is not a requirement of the first thirty days.
              </p>

              <h2>Days 31 to 60: the swing, then your own chart</h2>
              <p>
                The second month is where a group cohort and a private hour start to feel different. The shared class is still teaching structure: a trend, a range, and a swing you can defend without squinting. Market structure, as a reading rather than as a slogan, is{" "}
                <Link href="/blog-market-structure">market structure for UAE traders</Link>. Stay with the same pair unless the instructor moves the example. Changing symbols because the first one felt slow is how the month resets to day one.
              </p>
              <p>
                Write a plan line before you sit down: the pair, the timeframe, and what would make you do nothing. The fields of that line are on{" "}
                <Link href="/blog-forex-trading-plan-uae">a forex trading plan and journal</Link>. After the session, one row is enough. The container for that row, when the week is already full, is{" "}
                <Link href="/blog-trading-journal-system-dubai">a trading journal system for busy professionals in Dubai</Link>.
              </p>
              <p>
                Book a private hour in this block when a question has survived two group classes. Typical questions that deserve the hour: the swing on the pair you actually watch, a stop you moved after the click, or a diary that cannot hold the cohort&apos;s evening. Bring the chart open and the question written. What to carry into that first sitting is{" "}
                <Link href="/blog-first-private-forex-lesson-dubai">your first private forex lesson in Dubai</Link>. A private hour booked so you can skip the swing and talk about size is early. Size, once the swing is real, is{" "}
                <Link href="/blog-risk-management">how much to risk per trade</Link>.
              </p>

              <PostCta path={path} placement="mid" />
              <h2>Days 61 to 90: a decision, not a new syllabus</h2>
              <p>
                The third month is a review of the first two. You should be able to open one pair, mark the last two swings, and say whether you followed the line you wrote before the click. If those three things are still shaky, the useful decision is to stay on the beginner track. Booking the advanced hour to escape the repetition is an expensive way to hear the first page again.
              </p>
              <p>
                Use one sitting, private or at the end of a group class, to choose the next quarter. Three honest outcomes cover most people:
              </p>
              <ul>
                <li>Stay in the group. The shared list is still teaching you, and your questions fit the room.</li>
                <li>Add a private hour beside the group, on the pair the cohort does not open. How to use both in the same month is <Link href="/blog-private-and-group-forex-classes-dubai">private and group classes together</Link>.</li>
                <li>Pause. The diary deleted the classes. Fix the calendar before you buy another month. The note for a Sunday-to-Thursday week is <Link href="/blog-executive-forex-study-schedule-dubai">a study schedule for a busy executive</Link>.</li>
              </ul>
              <p>
                Write the outcome in one sentence and keep it. A fourth outcome, &quot;I will know what to do in any market,&quot; is not available at day 90. Forex trading can lose the money in a trading account. A beginner cohort does not remove that loss. It decides the order in which you meet the subject.
              </p>

              <h2>What these ninety days will not do</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>A reasonable hope</th>
                      <th>What the course does not provide</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>You can explain a quote and point at a swing on one pair.</td>
                      <td>A list of trades to copy, or a result in dirhams.</td>
                    </tr>
                    <tr>
                      <td>You have a demo habit and a short note after each sitting.</td>
                      <td>A live account opened for you, or a broker balance included in the fee.</td>
                    </tr>
                    <tr>
                      <td>You know whether the next quarter is group, private, or a pause.</td>
                      <td>A reason to skip Basic to Intermediate because your job title is senior.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The promises that do not belong in a beginner course are also on the expectations page linked above. Read them before you pay. The six checks for this academy are on <Link href="/why-choose-us">the enrolment checklist</Link>.
              </p>

              <h2>A week that is already sold</h2>
              <p>
                Many private-sector jobs in the UAE run Sunday to Thursday. An evening class can be in the room in Dubai or on a screen from DIFC, Business Bay, Abu Dhabi, or another emirate. The clock is Gulf Standard Time, UTC+4, all year. From Saturday morning until Monday morning, UAE time, the forex market is shut. A weekend hour can still review the chart you marked during the week. It will not show a new London candle. That limit is on <Link href="/weekend-forex-classes-dubai">weekend forex classes in Dubai</Link>.
              </p>
              <p>
                Put the study where the week has already survived once. For many people that is one evening after work, plus twenty minutes on the demo the next day. Two hours every night is a plan for someone whose diary is empty. If you cannot name the evening, say so in the first message. The academy is open 24/7. There is no printed weekly timetable. The time you are offered is the one that fits the hours you name.
              </p>

              <h2>What to send when you want the beginner track</h2>
              <p>
                Write four facts. Track: Basic to Intermediate. Format: group or private. Place: Dubai, or online, and the emirate if you will not be in the room. Time: the hours you can keep for the next month, not a wish for a morning you do not have. Ask for the fee in AED.
              </p>
              <p>
                A usable message: &quot;Beginner forex course. First 90 days. Group class, in Dubai, after 7pm Gulf Standard Time. I can keep Tuesday. Please quote the fee in AED.&quot; Swap the day, or swap Dubai for online, so the line is yours.
              </p>
              <p>
                Send it from the <Link href="/contact">contact page</Link>, the chat on this site, or{" "}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp +971 55 904 7030
                </a>
                . The classroom is in Dubai, UAE. Ask for directions on WhatsApp after a time is agreed. If you are still choosing a person rather than a calendar, read{" "}
                <Link href="/blog-choose-forex-mentor-dubai">how to choose a forex mentor in Dubai</Link> first. The offer, as mentorship rather than as a beginner cohort, is{" "}
                <Link href="/forex-mentorship-dubai">forex mentorship in Dubai</Link>.
              </p>

              <h2>Questions about the first 90 days</h2>
              <FaqList items={ninetyFaq} />
              <AcademyLinks lead="When the calendar makes sense and you want a seat, the school pages are the" />
              <PostCta path={path} />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.howToStart]}
          englishVideos={mt5English ? [mt5English] : []}
          title="See the platform before day one"
          intro="The English lesson, from Equity Global English, walks through opening a broker account and using MetaTrader 5. The Malayalam tab is an Equity Global introduction to starting forex. Both are previews of how topics are taught. They are not the ninety days, and they are not a seat in Dubai."
        />
      </main>

      <Footer />
    </>
  );
}
