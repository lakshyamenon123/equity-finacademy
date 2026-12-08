import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import YouTubeSection from "../components/YouTubeSection";
import AcademyLinks from "../components/AcademyLinks";
import FaqList from "../components/FaqList";
import Link from "next/link";
import AuthorByline from "../components/AuthorByline";
import { pageMetadata } from "../lib/seo";
import { articleSchema, breadcrumbSchema, faqPageSchema, localAcademySchema } from "../lib/schema";
import { ENGLISH_VIDEOS, VIDEOS } from "../lib/videos";
import { whatsappHref } from "../lib/whatsapp";
import PostCta from "../components/PostCta";

const path = "/blog-december-close-private-forex-practice-dubai";
const headline = "A December Close for a Private Forex Practice in Dubai";
const description =
  "Four lines to close a private forex practice in December: the symbol you kept, the weeks you opened it, the blanks, and the question still open.";

const closeFaq = [
  {
    q: "Is this the weekly performance review, written in December?",
    text: "No. The weekly review is twenty-five minutes with the rows you already wrote. This page is one sitting, or one page, at the end of the calendar year. It does not recount every week. It records whether the same symbol stayed open, which weeks were blank, and which question is still unanswered.",
  },
  {
    q: "Should the mentor total the year in dirhams?",
    text: "No. A profit figure, a loss figure, and a tax figure are not the lesson. Broker statements belong in a separate folder an adviser can read. That page is education. It is not tax advice. The private hour can look at the four lines and at one chart. It does not produce a score for the year.",
  },
  {
    q: "I will be travelling for the rest of December. Do I still book the hour?",
    text: "Write the four lines either way. Book the hour if you can sit in Dubai, or online on Gulf Standard Time, in a room with the door shut. If you cannot name that hour, send the pause note instead and bring the four lines when you return. A close you join from a car is not a close.",
  },
  {
    q: "My question is still the shared syllabus. Is a private hour required?",
    text: "No. If the open question is a candle, a swing, or the next topic on the list, a group forex class can hear it. Book a private one-to-one hour when the question is your chart, your learning amount, or a mistake you would not say in a room. The tracks are the same either way.",
  },
];

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");
const whatsapp = whatsappHref(
  "Hi Gopi, I would like a free demo class or a one-to-one meeting. I want to close my private forex practice for December"
);

export const metadata = pageMetadata({
  title: "A December Close for a Private Forex Practice | Dubai",
  description,
  keywords:
    "private forex training Dubai, one to one forex classes Dubai, personal forex coaching UAE, forex course Dubai, year end forex review Dubai",
  path,
  type: "article",
});

const postSchema = articleSchema({
  headline,
  description,
  path,
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  type: "BlogPosting",
});

export default function DecemberClosePrivateForexPracticePost() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={localAcademySchema({ description, path })} />
      <JsonLd data={faqPageSchema(closeFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "December Close", path },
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
              <span className="current">December Close</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">YEAR CLOSE</span>
              <h1>{headline}</h1>
              <AuthorByline detail="8 Dec 2026 · 12 min read" />

              <p>
                December is when many people in Dubai already sit with the rest of their capital. A business owner closes a year of invoices. An investor looks at what an adviser already runs. A DIFC professional has a pack that is not this chart. This page is none of those meetings. It is four lines about the forex practice you kept, written before you ask for a private hour to read them.
              </p>
              <p>
                The weekly meeting with the rows you already wrote is{" "}
                <Link href="/blog-forex-performance-review-dubai">a weekly forex performance review</Link>. The file those rows live in, and the morning you rename it, is{" "}
                <Link href="/blog-trading-journal-system-dubai">a trading journal system for busy professionals</Link>. Broker statements, listed by month and never totalled here, are{" "}
                <Link href="/blog-forex-tax-record-keeping-uae">forex record-keeping habits for UAE traders</Link>. That page is education. It is not tax advice. If you will not sit at all until the new year, write the pause first:{" "}
                <Link href="/blog-pause-personal-forex-coaching-uae">how to pause personal forex coaching before a planned gap</Link>. Stay here when you want one sitting, private or in a group, to close the practice file.
              </p>

              <h2>The four lines</h2>
              <p>
                Copy them onto one page. Replace anything that is not true. If a line is a guess, leave it blank. The teacher is <Link href="/gopi-chandran">Gopi Chandran</Link>. He can read a blank. He cannot read a year you rebuilt from memory on the way to the room.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th>What you write</th>
                      <th>What you leave out</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>The symbol</td>
                      <td>The one chart you meant to keep. If you changed it, write both names and the month you changed.</td>
                      <td>A tour of every market you opened in passing.</td>
                    </tr>
                    <tr>
                      <td>The weeks you opened it</td>
                      <td>A count you can check against the journal, or the word &quot;most&quot; if you will not pretend to a number.</td>
                      <td>A story about how busy the firm was.</td>
                    </tr>
                    <tr>
                      <td>The blanks</td>
                      <td>The weeks you did not open the chart. Travel, a board close, or a week you simply did not.</td>
                      <td>A promise that next year will have no blanks.</td>
                    </tr>
                    <tr>
                      <td>The question still open</td>
                      <td>One sentence. A swing you still cannot mark. A stop you wrote and did not keep. A track you may have started too far ahead.</td>
                      <td>A request for a result in dirhams.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                One symbol for the hour, when you already watch currencies, gold, and shares, is{" "}
                <Link href="/blog-one-symbol-private-forex-hour-dubai">how to choose the chart a private hour will open</Link>. If the year used two symbols, the close still picks one for the sitting. The other name stays on the page as a fact. It does not become a second lesson.
              </p>

              <h2>What the close is not allowed to become</h2>
              <p>
                A good December in the business is not a reason to enlarge the learning amount on the same afternoon. A poor December is not a reason to hide the chart. The amount you can lose was written before this page. If you want to change it, date the change on a quiet day and leave the previous line visible. The arithmetic, once the slice is real, is{" "}
                <Link href="/blog-forex-position-sizing-high-capital-uae">position sizing for a high-capital account</Link>. Company cash stays out of that slice. The note for a founder is{" "}
                <Link href="/blog-forex-risk-framework-business-owners-dubai">a forex risk framework for business owners in Dubai</Link>.
              </p>
              <p>
                Capital an adviser already runs, and the cash you need for living, stay off this page. The three lines that separate them from a learning sleeve are{" "}
                <Link href="/blog-personal-capital-map-before-forex-dubai">a personal capital map</Link>. Whether a currency market belongs beside wealth you already hold is{" "}
                <Link href="/blog-forex-portfolio-diversification-uae">forex beside a portfolio</Link>. This close does not make that decision again. It asks whether you opened the chart you said you would open.
              </p>
              <p>
                The two tracks do not restart because the year is ending. Basic to Intermediate is the start when the swing is still unclear. Advanced Institutional Strategies assumes you can already mark one. Both lists are on the <Link href="/courses">courses page</Link>. A senior title, a year of watching prices at work, or a large account does not choose the advanced list by itself. If the open question is the swing, the December hour is spent on the swing.
              </p>

              <PostCta path={path} placement="mid" />

              <h2>A private hour, or a group class</h2>
              <p>
                Book a private one-to-one hour when the four lines mention your chart, your learning amount, or a mistake you would not say aloud. That room is{" "}
                <Link href="/blog-private-forex-mentorship-hour-dubai">what a private mentorship hour contains</Link>. If the numbers cannot be in a group, the choice of room is already written:{" "}
                <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private or group, when the numbers stay private</Link>. Personal forex coaching, across more than one sitting, is{" "}
                <Link href="/blog-personal-forex-coaching-uae">what a coaching plan in the UAE looks like</Link>. This page is the year-end sitting, not the whole plan.
              </p>
              <p>
                Book a group forex class in Dubai when the open question is still the shared list: a candle, a swing, the next topic. Other people&apos;s questions are the point of that room. How to arrive ready is{" "}
                <Link href="/blog-prepare-group-forex-class-dubai">how to prepare for a group forex class</Link>. Evening seats on Gulf Standard Time are{" "}
                <Link href="/blog-evening-group-forex-classes-dubai">evening group classes</Link>. The school page for both rooms is{" "}
                <Link href="/private-group-forex-training-dubai">private and group forex training</Link>.
              </p>
              <p>
                If the honest cadence for the month is one sitting, and the other weeks are a review or a blank, read{" "}
                <Link href="/blog-vip-one-to-one-forex-programme-dubai">a VIP one-to-one hour for a busy month</Link> before you buy a weekly promise you will not keep. December is often that month. Say so.
              </p>

              <h2>Where you sit, and the clock</h2>
              <p>
                The classroom is in Dubai, UAE. The same hour is taught live online on Gulf Standard Time. From Saturday morning until Monday morning, UAE time, the forex market is shut. A weekend sitting can review the chart you marked. It will not show a new London candle. Session times are in{" "}
                <Link href="/blog-forex-market-hours-dubai">forex market hours in Dubai</Link>. The weekend seat is{" "}
                <Link href="/weekend-forex-classes-dubai">weekend forex classes in Dubai</Link>.
              </p>
              <p>
                If you will be in Downtown Dubai, DIFC, or Business Bay and the drive is the part you cannot add, write online on the hold. The same is true from Dubai Marina, Palm Jumeirah, or Emirates Hills. The syllabus does not change with the district. When the commute is the real constraint, read{" "}
                <Link href="/blog-forex-classes-palm-emirates-hills-business-bay">forex classes for Palm Jumeirah, Emirates Hills and Business Bay</Link>. From Abu Dhabi, the hour is online, or in person in Dubai if you are already coming. There is no second campus. That page is the{" "}
                <Link href="/forex-course-abu-dhabi">forex course for Abu Dhabi</Link>. Professionals whose question is the desk, rather than the year-end page, should read{" "}
                <Link href="/blog-forex-mentorship-difc-professionals">forex mentorship for DIFC professionals</Link>.
              </p>
              <p>
                Ask for directions on WhatsApp after a time is agreed. The online seat, if you will not be in Dubai, is the{" "}
                <Link href="/online-forex-course-uae">online forex course for the UAE</Link>. Name the city you will actually be in. If the hour does not exist in that city, move the sitting or send the pause note.
              </p>

              <h2>The message that books the close</h2>
              <p>
                &quot;I want one private hour to close the practice year. EUR/USD, demo. I opened that chart in most weeks and left two weeks blank while I was travelling. The question still open is whether I can mark the last swing without help. Thursday 10 December, 8pm Gulf Standard Time, online from Abu Dhabi. Please quote the fee in AED. I am not asking for a total of the year.&quot; Change the symbol, the blanks, the city, and the time so the lines are true. A message that says &quot;year-end review package&quot; cannot be answered, because there is no second product.
              </p>
              <p>
                Private and group training starts from AED 1,500. The figure for the hour you named is quoted when you ask. What a quote includes is on <Link href="/pricing">pricing</Link>. Practical sessions use StarTrader, regulated by the UAE Securities and Commodities Authority, on MetaTrader 5. You open the account yourself. The course fee and the broker balance are separate. Forex trading can lose the money in the trading account. A tidy December page does not remove that loss. It shows whether you looked.
              </p>

              <h2>Book a free demo class or a one-to-one meeting</h2>
              <p>
                Ask for a <Link href="/free-demo">free demo class</Link>, or a one-to-one meeting with Gopi, when you want to see the teaching before you reserve the close. Paste the four lines, Dubai or online, and the time you can keep. Ask for the fee in AED. A demo is a look at the teaching. It is not a year of review delivered in one evening.
              </p>
              <p>
                Use the chat on this site, the <Link href="/contact">contact form</Link>, or{" "}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp +971 55 904 7030
                </a>
                . The academy is open 24/7 and is rated 5.0 on Google from 30+ reviews. More than 2,000 students have trained through Equity Global and live classes. Those figures describe the school. They do not describe your year. Read the listing from the{" "}
                <Link href="/success-stories">reviews page</Link>. The rules of a booking are on the <Link href="/terms">terms page</Link>. The six checks before you pay are on <Link href="/why-choose-us">Why Choose Us</Link>.
              </p>
              <h2>Questions about closing the practice year</h2>
              <FaqList items={closeFaq} />
              <AcademyLinks lead="The school pages, once the four lines are written, are the" />
              <PostCta path={path} />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.metatrader]}
          englishVideos={mt5English ? [mt5English] : []}
          title="See the platform the year was marked on"
          intro="The English lesson, from Equity Global English, walks through opening a broker account and using MetaTrader 5. The Malayalam tab is an Equity Global tutorial for the same platform. Neither recording closes the year, and neither is a reason to add a second symbol in December."
        />
      </main>

      <Footer />
    </>
  );
}
