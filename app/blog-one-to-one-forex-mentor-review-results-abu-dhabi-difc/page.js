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

const path = "/blog-one-to-one-forex-mentor-review-results-abu-dhabi-difc";
const headline = "A One-to-One Forex Mentor for Abu Dhabi and DIFC Professionals Reviewing Their Own Results";
const description =
  "The file Abu Dhabi and DIFC professionals bring to a private hour: one symbol, a date range, four counts, and one question.";

const resultsFaq = [
  {
    q: "Is this the weekly performance review?",
    text: "No. The weekly review is a twenty-five minute meeting you hold with your own rows. This page is the file you prepare when a teacher will be in the room, or on the same call, and the subject is a history you already have. You can do both. They are not the same hour.",
  },
  {
    q: "I have platform history and no journal. Is the file still useful?",
    text: "Yes. Count what the platform can show, and write “no plan” if you had no written plan in that window. The journal note is the system for the next month. Do not invent rows you did not write at the time.",
  },
  {
    q: "Should I email the broker statement or the MT5 report?",
    text: "No. The file is the date range, one symbol, demo or live, four counts, and one question. A statement PDF often carries the account number. The folder for statements you might hand a tax adviser is a different note. This hour does not need it.",
  },
  {
    q: "The history is on my work machine in DIFC. Can I export it?",
    text: "Not if the book is a client book or an employer book. A personal demo belongs on a personal machine. If you cannot separate the two, do not send a file. Say that in the first message and keep the hour on a clean chart.",
  },
];

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");

export const metadata = pageMetadata({
  title: "Review Forex Results with a Mentor | DIFC and Abu Dhabi",
  description,
  keywords:
    "one to one forex mentor Abu Dhabi, DIFC forex mentor, review forex results with a coach UAE, private forex mentorship finance professionals Dubai",
  path,
  type: "article",
});

const postSchema = articleSchema({
  headline,
  description,
  path,
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  type: "BlogPosting",
});

export default function ReviewResultsMentorPost() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={faqPageSchema(resultsFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Review Your Own Results", path },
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
              <span className="current">Review Your Own Results</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">YOUR RESULTS</span>
              <h1>{headline}</h1>
              <AuthorByline detail="11 Dec 2026 · 13 min read" />

              <p>
                You already work around markets, or you have a demo history you are willing to look at without a story about a good Tuesday. You do not need a first month on what a candle is. You want one private hour in which a mentor looks at what you already did. This page is the file you prepare before that hour is booked.
              </p>
              <p>
                It is not{" "}
                <Link href="/blog-forex-performance-review-dubai">the weekly performance review</Link>. That meeting is yours, for about twenty-five minutes, with the rows you wrote. It is not{" "}
                <Link href="/blog-evaluate-forex-mentor-teaching-uae">how to evaluate a mentor&apos;s teaching</Link>, which is what you watch once you are in a demo. It is not{" "}
                <Link href="/blog-forex-mentorship-difc-professionals">forex mentorship for DIFC professionals</Link>, which is the desk boundary, and it is not{" "}
                <Link href="/blog-private-forex-mentorship-abu-dhabi">private forex mentorship in Abu Dhabi</Link>, which is the booking around a professional week. Those pages still apply. This one is the page you bring.
              </p>

              <h2>Who the hour is for</h2>
              <p>
                A finance professional in Abu Dhabi, DIFC, or elsewhere in the UAE who can name one symbol they have already traded or marked, and who can keep a private hour on Gulf Standard Time. The history can be a demo. It can be a small live account you opened yourself. It should not be a client book, an employer book, or a printout you would not leave on a desk at home.
              </p>
              <p>
                If the numbers cannot be said in front of other students, the room is private. That choice is{" "}
                <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private one-to-one or a group, when the numbers stay private</Link>. A group hour follows the shared list on the <Link href="/courses">courses page</Link>. It is a poor place to read your tickets aloud.
              </p>

              <h2>The file, on one page</h2>
              <p>
                Copy from the platform. Do not improve the numbers from memory. A blank is better than a tidy guess.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th>What you copy</th>
                      <th>What you leave out</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Window</td>
                      <td>A start date and an end date in Gulf Standard Time. Twenty dealing days, or the last month you were actually active, is enough for one hour.</td>
                      <td>A year of tickets. The hour cannot read them, and you will narrate instead of pointing.</td>
                    </tr>
                    <tr>
                      <td>Symbol</td>
                      <td>One symbol. EURUSD is a fine default. Gold is fine if gold is the history you want read.</td>
                      <td>A second symbol &quot;if there is time&quot;. There is not. Choose the day before.</td>
                    </tr>
                    <tr>
                      <td>Account</td>
                      <td>The word demo or the word live.</td>
                      <td>The account number, the server, the login, and the investor password.</td>
                    </tr>
                    <tr>
                      <td>Four counts</td>
                      <td>Tickets on that symbol in the window. How many followed a written plan. How many had the stop moved after entry. How many sessions stopped when the plan said to stop.</td>
                      <td>A profit total as the question. A screenshot of the whole account. If you had no written plan, write &quot;no plan&quot; once.</td>
                    </tr>
                    <tr>
                      <td>One question</td>
                      <td>A sentence a teacher can answer on a chart. &quot;I moved the stop on 6 of 14 tickets. I want to see where on the chart I did that.&quot;</td>
                      <td>A request for the next trade, a target, or a view on next week&apos;s data.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>How to count the rows in MetaTrader 5</h2>
              <p>
                On the desktop platform, open Toolbox and the History tab. Right-click inside the history and set a custom period to the window you wrote down. Read the rows for the one symbol. You are counting tickets, not grading the month.
              </p>
              <ul>
                <li>A market entry and its close are one round trip for this count if that is how your journal already treats them. If you have no journal, count the deals the History tab shows and say that you counted deals. Do not mix the two methods in one file.</li>
                <li>Write the time zone you used. MetaTrader 5 can show server time. Your file should say Gulf Standard Time, and you should know the offset of that server before you argue with a candle.</li>
                <li>A right-click report can save an HTML file. You do not need to send it. Reports often include the account number. The counts are enough.</li>
                <li>If several symbols are mixed, filter by eye or by the symbol column. Do not export the whole account to make the filtering someone else&apos;s work.</li>
              </ul>
              <p>
                The fields on the ticket that created those rows are named in{" "}
                <Link href="/blog-mt5-order-ticket-dubai">the MT5 order ticket</Link>. The container for a row you write on the day, so the next review is not a reconstruction, is{" "}
                <Link href="/blog-trading-journal-system-dubai">a trading journal system for busy professionals</Link>. Broker statements you might hand an adviser live in a different folder:{" "}
                <Link href="/blog-forex-tax-record-keeping-uae">forex record-keeping habits</Link>. That page is education about documents. It is not this hour.
              </p>

              <PostCta path={path} placement="mid" />

              <h2>What the mentor does with the page</h2>
              <p>
                The teacher is <Link href="/gopi-chandran">Gopi Chandran</Link>. In the hour he can look at the four counts and at the one chart, and teach the gap the question names. He does not take the login. He does not tell you which ticket to send next. You still decide whether anything is placed after the hour, on an account you opened yourself.
              </p>
              <p>
                If the file says &quot;no plan&quot;, the useful work may be to point at one swing and to name where a written line would have sat. That is a lesson. It is not a verdict on your job in DIFC or in Abu Dhabi. If the counts are mostly stops moved after entry, the hour stays on those tickets. It does not open a second symbol to change the subject.
              </p>
              <p>
                Training starts from AED 1,500. The quote for this private hour is given in AED when you ask, and it names the format. The course fee and any broker balance are separate. Practical sessions use StarTrader, regulated by the UAE Securities and Commodities Authority, on MetaTrader 5. What you should be able to see in the teaching, once a demo is the next step, stays in the teaching-process note. What to carry into a first sitting, if this is that sitting, is{" "}
                <Link href="/blog-one-to-one-forex-classes-dubai">how to prepare for one-to-one forex classes</Link>.
              </p>

              <h2>Abu Dhabi, DIFC, and the clock</h2>
              <p>
                Online from Abu Dhabi or from a desk in DIFC is the same teacher and the same two tracks. An in-person hour is in Dubai, UAE, when the drive is realistic on a day you can keep. There is no campus in Abu Dhabi and no campus in DIFC, and the fee does not change with the district. Ask for directions on WhatsApp after a time is agreed. The published location is Dubai, UAE.
              </p>
              <p>
                Name two times in the next fortnight, in Gulf Standard Time. A Sunday-to-Thursday market week often means an evening after the desk is clear, or a weekend review of charts you have already marked. The market is shut from Saturday morning until Monday morning, UAE time. Say which of the two times survives a committee meeting. The page for the Abu Dhabi course, as a course rather than as this file, is{" "}
                <Link href="/forex-course-abu-dhabi">forex course in Abu Dhabi</Link>. The online seat for any emirate is the{" "}
                <Link href="/online-forex-course-uae">online forex course for the UAE</Link>.
              </p>

              <h2>What to send</h2>
              <p>
                A usable message: &quot;I work in DIFC and I want a one-to-one hour on my own results. Symbol EURUSD, demo, 2 November to 27 November, Gulf Standard Time. Fourteen tickets, no written plan, stop moved after entry on six. Question: show me those six on the chart. I can do Wednesday after 7pm, online. Please quote the private hour in AED.&quot; Change the district, the dates, and the counts so they are the rows you counted.
              </p>
              <p>
                Send it from the <Link href="/contact">contact page</Link> or WhatsApp +971 55 904 7030. A <Link href="/free-demo">free demo class</Link> can be the first look at the teaching if you have not sat with this academy before. Bring the file either way. Do not send the file to a group chat. The wider offer, as mentorship rather than as one page, is{" "}
                <Link href="/forex-mentorship-dubai">forex mentorship in Dubai</Link>. The other notes are on the <Link href="/blog">blog</Link>.
              </p>

              <h2>Questions about the results file</h2>
              <FaqList items={resultsFaq} />
              <AcademyLinks lead="The school pages, once the file is one page, are the" />
              <PostCta path={path} />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.metatrader]}
          englishVideos={mt5English ? [mt5English] : []}
          title="Where the account history sits"
          intro="The English lesson, from Equity Global English, walks through opening a broker account and using MetaTrader 5. The History tab is where the four counts come from. The Malayalam tab is the Equity Global MetaTrader 5 tutorial. Watch either recording so the private hour starts from rows you have already counted. Neither recording is the class in Dubai, and neither is a review of your results."
        />
      </main>

      <Footer />
    </>
  );
}
