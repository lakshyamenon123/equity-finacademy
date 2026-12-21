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

const path = "/blog-trading-journal-system-dubai";
const headline = "A Trading Journal System for Busy Professionals in Dubai";
const description =
  "A trading journal system for busy professionals in Dubai: one file, five columns, a twelve-minute evening, and a check against MetaTrader 5. Private mentorship from AED 2,000.";

const journalFaq = [
  {
    q: "Is this the same page as the trading plan, or the weekly review?",
    text: "No. The plan page is what you write before a session, and the fields of a single row after a trade. This page is the system around those rows: one file, a time of day, and a rule for a missing line. The weekly review is a separate meeting with the rows, about twenty-five minutes, once in the week. If you copy the rows into a longer document and call it a system, you have made a second journal.",
  },
  {
    q: "Where should the file live if the week is already full?",
    text: "One note you can open in a minute, on the phone or a single document, with a backup you have tested once. Not a chat thread to yourself, and not a camera roll of charts. If finding the file takes longer than writing the row, the system will die on a Thursday in Dubai. Name the place at the top of the note.",
  },
  {
    q: "What if I had no time to write on the day?",
    text: "Write 'missing' on the next honest evening, with the date of the ticket in Gulf Standard Time. Do not reconstruct a clever reason three days later and pretend it was written at the desk. A missing row is a result. The weekly review is where you notice a run of them. It is not a reason to skip the file.",
  },
  {
    q: "Should demo and live share one page?",
    text: "No. Use the same columns, and keep two sections, or two notes. A demo row is practice. A live row is a ticket with money at a broker. Mixing them lets a busy reader treat both as a score. What a demo will not show you is a different note.",
  },
  {
    q: "Can I bring this file to a private hour?",
    text: "Yes. Bring the last few rows, the symbol, and whether the book was demo or live. Leave the password, the account number, and any company ledger out of the note. The hour can read the sentence you wrote. It does not need the rest of your affairs. The fee is quoted in AED when you enquire.",
  },
  {
    q: "I watched the chart and placed no ticket. Is that a missing row?",
    text: "No. Missing means you did not write, or you did not sit down. A session with no ticket is still a row: the time in Gulf Standard Time, the book, the symbol, whether you followed the plan to stay flat, and one sentence. No ticket is a fact about the session. It is not a gap in the file.",
  },
  {
    q: "What do I copy into the message before a private hour?",
    text: "Three lines, not the whole file. The symbol, demo or live, and the sentence from the latest row you want read. Add the time you can keep. Leave the password, the account number, and any company ledger out. The fee is quoted in AED when you enquire.",
  },
  {
    q: "Do I need a finished journal before a free demo class?",
    text: "No. If a few rows already exist, copy the symbol and one sentence into the booking so the hour opens the chart you mean. If the file is empty, say so. The free demo shows how a class is taught. It does not grade a journal, and it is not the paid course. Training starts from AED 2,000 when you enrol.",
  },
  {
    q: "What is the evening journal framework on this page?",
    text: "Four parts a busy evening in Dubai can finish. One file with five columns. Demo and live kept in separate sections. A weekly check of live rows against the MetaTrader 5 account history. Three lines copied into a message before a private hour with Gopi Chandran at Equity Fin Academy. The framework is the container around a row. It is not a new method, and it is not a broker statement.",
  },
];

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");
const whatsapp = whatsappHref(
  "Hi Gopi, I would like a private hour to read a short trading journal with me. Please quote the fee in AED."
);

export const metadata = pageMetadata({
  title: "Trading Journal System for Dubai Professionals",
  description,
  keywords:
    "trading journal system Dubai, forex journal busy professionals, private forex mentorship Dubai, forex notes for executives UAE, forex training Dubai",
  path,
  type: "article",
});

const postSchema = articleSchema({
  headline,
  description,
  path,
  datePublished: "2026-11-28",
  dateModified: "2026-12-18",
  type: "BlogPosting",
});

export default function TradingJournalSystemPost() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={faqPageSchema(journalFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Journal System", path },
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
              <span className="current">Journal System</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">JOURNAL</span>
              <h1>{headline}</h1>
              <AuthorByline detail="28 Nov 2026 · updated 18 Dec 2026 · 28 min read" />

              <p>
                A busy professional in Dubai does not fail at a journal because the columns were too few. The file was in three places, the row was promised for Sunday, and Sunday already belonged to the company. This page is the system that can survive that week. It is one file, five columns, and a rule for when the line is written. It is not a new strategy.
              </p>
              <p>
                The words inside a single row are already on{" "}
                <Link href="/blog-forex-trading-plan-uae">how to write a forex trading plan and journal</Link>. The meeting you hold with those rows, once, is{" "}
                <Link href="/blog-forex-performance-review-dubai">a weekly forex performance review</Link>. Stay here for the container: where it lives, what a short evening is allowed to finish, and what you carry into a private hour with{" "}
                <Link href="/gopi-chandran">Gopi Chandran</Link> at Equity Fin Academy. Classes are in person in Dubai, UAE, and live online across the UAE on Gulf Standard Time. Training starts from AED 2,000. A demo class is free.
              </p>

              <h2 id="evening-framework">The evening journal framework</h2>
              <p>
                Google and a tired reader need the same thing from this URL: one document that can be used tonight, without opening three other notes first. The framework has four parts. Finish them in order. If the evening is shorter than twelve minutes, stop after part one and write the word missing for the rest.
              </p>
              <ol>
                <li>
                  <strong>One file.</strong> Five columns: when, book, symbol, followed, and one sentence. The location of the file is the first line of the note.
                </li>
                <li>
                  <strong>Two sections.</strong> Demo rows and live rows use the same columns and do not share a heading.
                </li>
                <li>
                  <strong>One history check.</strong> Once a week, match live rows to the MetaTrader 5 account history. You are counting gaps. You are not totalling money.
                </li>
                <li>
                  <strong>Three lines for the hour.</strong> Symbol, demo or live, and the sentence you want read. That is what a private sitting at Equity Fin Academy can use.
                </li>
              </ol>
              <p>
                The agenda of that sitting is{" "}
                <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour in Dubai contains</Link>.
                If the sentence would name a balance, an employer, or family capital, the room is{" "}
                <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private rather than a group</Link>.
                If you live in Abu Dhabi and the file is really a list of currencies you already hold, write that list on{" "}
                <Link href="/blog-currency-exposure-abu-dhabi-professionals">currency exposure for Abu Dhabi professionals</Link>{" "}
                before you call the list a journal.
              </p>

              <h2>Where each fact belongs</h2>
              <p>
                A soft, unfinished note usually fails because three different jobs were forced into one file. Use this placement before you add a column.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Fact</th>
                      <th>Where it lives</th>
                      <th>What you do with it</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Date and time in Gulf Standard Time, demo or live, one symbol, followed yes or no, one sentence</td>
                      <td>This journal</td>
                      <td>Write it the same evening, or mark the date missing the next time you open the file</td>
                    </tr>
                    <tr>
                      <td>The plan line you meant to follow before the click</td>
                      <td>
                        <Link href="/blog-forex-trading-plan-uae">The trading plan page</Link>
                      </td>
                      <td>One line, written before the session. The journal only records whether you followed it</td>
                    </tr>
                    <tr>
                      <td>A count of missing rows across seven days</td>
                      <td>
                        <Link href="/blog-forex-performance-review-dubai">The weekly review</Link>
                      </td>
                      <td>About twenty-five minutes, once. It does not retype the rows into a second document</td>
                    </tr>
                    <tr>
                      <td>Broker statements, logins, and account numbers</td>
                      <td>
                        <Link href="/blog-forex-tax-record-keeping-uae">The statement folder</Link>
                      </td>
                      <td>Kept for an adviser. That page is not tax advice, and those papers do not go in the journal</td>
                    </tr>
                    <tr>
                      <td>A balance, an employer, or capital an adviser already runs</td>
                      <td>A private hour, or nowhere</td>
                      <td>Say so when you book. A group class is the wrong room for that sentence</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                A worked row, written as a blank and not as a client: &quot;Thu 8 Jan 2027, 21:20 GST. Live. EURUSD. Followed: no. I widened the stop after the click.&quot; The time is Gulf Standard Time. The book is live, so it will not sit under the demo heading. The symbol is one pair. Followed is no, because the plan line was broken after the click. The sentence can be read next week with the chart closed. There is no dirham total, because a total is not one of the five columns.
              </p>
              <p>
                How to judge the person who might read that sentence is in{" "}
                <Link href="/blog-best-forex-mentor-dubai-executives">how to choose a forex mentor in Dubai for executives</Link>.
                How a self-directed investor compares a private hour with a small group, including the fee, is in{" "}
                <Link href="/blog-best-forex-training-academy-uae-investors">a practical guide to a forex training academy in the UAE</Link>.
                The classroom for both is Dubai, UAE. Training starts from AED 2,000. A demo class is free.
              </p>

              <h2>A worked week you can copy</h2>
              <p>
                The table below is a blank, written so a tired evening has a shape. It is not a client, not a result, and not a week anyone at the academy traded. Sunday to Thursday is the ordinary UAE office week. Times are Gulf Standard Time. The symbol stays EURUSD except for one gold row, so you can see that a second symbol is a second line rather than a second file.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>When (GST)</th>
                      <th>Book</th>
                      <th>Symbol</th>
                      <th>Followed</th>
                      <th>Sentence</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Sun 4 Jan 2027, 20:40</td>
                      <td>Demo</td>
                      <td>EURUSD</td>
                      <td>Yes</td>
                      <td>Marked the last swing high and left the platform.</td>
                    </tr>
                    <tr>
                      <td>Mon 5 Jan 2027</td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td>Missing. DIFC day. Written Tuesday.</td>
                    </tr>
                    <tr>
                      <td>Tue 6 Jan 2027, 21:10</td>
                      <td>Demo</td>
                      <td>EURUSD</td>
                      <td>No</td>
                      <td>No plan line before the click, so followed is no.</td>
                    </tr>
                    <tr>
                      <td>Wed 7 Jan 2027, 21:05</td>
                      <td>Demo</td>
                      <td>XAUUSD</td>
                      <td>Yes</td>
                      <td>Gold only. One sentence. The euro waited.</td>
                    </tr>
                    <tr>
                      <td>Thu 8 Jan 2027, 21:20</td>
                      <td>Live</td>
                      <td>EURUSD</td>
                      <td>No</td>
                      <td>I widened the stop after the click.</td>
                    </tr>
                    <tr>
                      <td>Fri 9 Jan 2027</td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td>No session. No row required.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Read that week once before you design a better template. Monday is missing, and the word is written on Tuesday, not rebuilt as a calm story on Sunday. Wednesday is gold, in its own row, because a second symbol does not share the euro line. Thursday is the first live row, and it is allowed to say the stop moved. Friday is empty because nobody sat down. A folder of screenshots would not show any of that.
              </p>
              <p>
                If your chart is already gold and you are still choosing who should read the Wednesday line, use{" "}
                <Link href="/blog-choose-forex-mentor-gold-xauusd-dubai">how to choose a forex mentor in Dubai for gold</Link>.
                If the quarter in front of you is January to March 2027, the calendar around the file is{" "}
                <Link href="/blog-q1-2027-forex-learning-roadmap-dubai-executives">a Q1 2027 roadmap for Dubai executives</Link>.
                The agenda of the hour that might read three of these lines is{" "}
                <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
              </p>

              <h2>Match the live rows to the platform history</h2>
              <p>
                Once a week, before any longer review, open the account history on MetaTrader 5 and the live section of this file. You are looking for tickets with no row, and rows with no ticket. Three passes are enough.
              </p>
              <ol>
                <li>Count the live tickets in the history for that week, in Gulf Standard Time. Write the number in the margin. Do not total the money.</li>
                <li>Count the live rows in the file for the same dates. A missing line is not a row. A session with no ticket is a row, and it will not appear in the history. That difference is expected.</li>
                <li>If a live ticket has no row, add the word missing and the date of the ticket. Do not invent the sentence you wish you had written. If a live row has no ticket, check that you did not file a demo fill in the live section.</li>
              </ol>
              <p>
                Stop there. The twenty-five minute meeting with those rows stays on{" "}
                <Link href="/blog-forex-performance-review-dubai">the weekly performance review</Link>. Broker statements stay in the other folder, on{" "}
                <Link href="/blog-forex-tax-record-keeping-uae">forex record-keeping habits for UAE traders</Link>. That page is not tax advice. The history check on this page is only the gap between the ticket and the line.
              </p>

              <h2>One file, and a place you can open tired</h2>
              <p>
                Choose the note before you choose a symbol. A single document, or a notes app you already unlock every day, with a backup you have opened once on a second device. Write the location in the first line, in plain words: &quot;Phone note, Trading journal, live&quot; or &quot;Folder on the laptop, demo&quot;. If you need a manual to find it, it is the wrong place.
              </p>
              <p>
                Do not keep the system in a chat you send to yourself, a camera roll, or a new spreadsheet each month. Those are how a Thursday after DIFC, Business Bay, or a site day disappears. Screenshots may sit under a row if the sentence needs the picture. A folder of pictures without the row is not a journal. The broker&apos;s own statements belong in a different folder, described in{" "}
                <Link href="/blog-forex-tax-record-keeping-uae">forex record-keeping habits for UAE traders</Link>. That page is about papers an adviser might read. It is not tax advice, and it is not this file.
              </p>

              <h2>Five columns a short evening can finish</h2>
              <p>
                The plan page allows a longer row when you have time. The system, on a week that is already sold, stops at five. If you add a sixth column, name what decision it changes. If you cannot, delete it. The point is a line you will actually write at 9pm, not a template you admire on Saturday.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Column</th>
                      <th>What a tired evening writes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>When</td>
                      <td>Date and time in Gulf Standard Time. UAE clocks do not move in summer.</td>
                    </tr>
                    <tr>
                      <td>Book</td>
                      <td>Demo or live. The two books do not share a section.</td>
                    </tr>
                    <tr>
                      <td>Symbol</td>
                      <td>One symbol. A second symbol is a second row, or it waits.</td>
                    </tr>
                    <tr>
                      <td>Followed</td>
                      <td>Yes or no, against the plan line you wrote before the session.</td>
                    </tr>
                    <tr>
                      <td>Sentence</td>
                      <td>One sentence you can read next week without the chart open.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                An example of a finished line, written as a blank and not as someone&apos;s trade: &quot;28 Nov 2026, 21:10 GST. Live. EUR/USD. Followed: no. I widened the stop after the click.&quot; There is no dirham total in that line on purpose. A result can be a note under the sentence if you want it. It is not the system. How a volume was chosen, if the question is size rather than the record, is{" "}
                <Link href="/blog-forex-position-sizing-high-capital-uae">position sizing for a high-capital account</Link>. The fields on the ticket itself are{" "}
                <Link href="/blog-mt5-order-ticket-dubai">the MetaTrader 5 order ticket</Link>.
              </p>

              <h2>Write it the same day, or mark it missing</h2>
              <p>
                The row belongs to the day of the ticket, in Gulf Standard Time. If the diary eats that day, the next honest block gets the word &quot;missing&quot; and the date of the ticket. Do not backfill a calm explanation after the weekend has rewritten the memory. A missing line is more useful than a polished one you do not trust.
              </p>
              <p>
                Put the block where the week has already survived once. For many people that is a few minutes after the platform is closed, not a new morning ritual. How a weekend review and a weekday evening differ, when the problem is the diary rather than the file, is{" "}
                <Link href="/blog-executive-forex-study-schedule-dubai">how to fit forex learning around a busy executive schedule</Link>. A rota, a site day, or a banking evening that deletes the block is{" "}
                <Link href="/blog-forex-training-doctors-engineers-bankers-uae">forex training for doctors, engineers and bankers</Link>. A week that will not repeat at all is{" "}
                <Link href="/blog-forex-coaching-entrepreneurs-flexible-week">private forex coaching for an irregular week</Link>. The system does not invent an hour you do not have. It records the hour you did, or the fact that you had none.
              </p>

              <PostCta path="/blog-trading-journal-system-dubai" placement="mid" />
              <h2>Keep demo and live in separate sections</h2>
              <p>
                Use the same five columns on a demo. Give the demo its own heading, or its own note. A live ticket does not get filed under practice because the week was embarrassing, and a demo ticket does not get filed as live because the result looked serious. What the demo will not show you, and when a live account is a separate decision, is in{" "}
                <Link href="/blog-demo-vs-live-mt5-uae">demo versus live on MT5</Link>.
              </p>
              <p>
                The account history on the platform is the check, not the journal. Once a week, before the review, look at the history and see whether every live ticket has a row. You are looking for missing lines, not for a new idea. The review itself stays on its own page. It counts. It does not retype the system into a second document.
              </p>

              <h2>What the private hour is allowed to see</h2>
              <p>
                Bring the last few rows, the symbol, and the book. A mentor can tell you the sentence is still a forecast, or that &quot;followed: yes&quot; does not match a stop that moved. That is a useful hour. A printout of a company, a list of other holdings, and a password are not. Wealth that already has an adviser stays in that conversation. The brief for that boundary is{" "}
                <Link href="/blog-premium-executive-forex-mentorship-dubai">premium executive forex mentorship in Dubai</Link>.
              </p>
              <p>
                What to carry into a first sitting, besides this file, is in{" "}
                <Link href="/blog-first-private-forex-lesson-dubai">your first private forex lesson in Dubai</Link>. The shape of the hour, once you are in the room or on the live link, is{" "}
                <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>. The shared syllabus, if you want a group seat instead of a file read, is on the{" "}
                <Link href="/courses">courses page</Link>. The offer, as mentorship rather than as a note, is{" "}
                <Link href="/forex-mentorship-dubai">forex mentorship in Dubai</Link>.
              </p>

              <h2>Close the note four times a year</h2>
              <p>
                A file that never ends becomes a file a private hour cannot read. Four times a year, on a morning you already keep, rename the note with the quarter and start a new one. Copy the location line and the five column names. Leave the old rows in the closed file. They stay in the same place, so a sentence from March can be found without scrolling it into the note you are writing now.
              </p>
              <p>
                If that morning is taken, rename the file on the next evening you write a row, and put the archive date at the top of the new note. A missed quarter is a fact, in the same way a missed day is a fact. Do not rebuild old rows from memory so the archive looks complete. The weekly meeting with the open note stays on{" "}
                <Link href="/blog-forex-performance-review-dubai">the performance review</Link>. It does not become a second archive.
              </p>

              <h2>A blank week, written as a template</h2>
              <p>
                This is a blank, not a person&apos;s week. Monday, missing. Tuesday, 21:15 GST, demo, EUR/USD, followed yes, one sentence about the swing you marked. Wednesday, missing. Thursday, missing. Friday, no ticket, so no row. The missing lines are what a full diary produces. They are not a reason to add columns, and they are not a reason to skip the file on the evening you did sit down. If a whole month looks like those missing lines, the next conversation is the booking, which is{" "}
                <Link href="/blog-return-private-forex-mentorship-dubai">returning to private forex mentorship after a gap</Link>. The system on this page stays as it is.
              </p>

              <h2>Twelve minutes, in order</h2>
              <p>
                A short evening fails when the first minute is spent choosing a template. Use the clock. If you finish early, stop. Do not add a column because time remains.
              </p>
              <ol>
                <li>Minute 0 to 1. Open the one file. If you cannot, the location line at the top is wrong. Fix that line before you write a trade.</li>
                <li>Minute 1 to 3. Date and time in Gulf Standard Time, and demo or live.</li>
                <li>Minute 3 to 5. One symbol. If you touched a second symbol, it is a second row or it waits until tomorrow.</li>
                <li>Minute 5 to 7. Followed: yes or no, against the plan line you wrote before the session. If there was no plan line, the answer is no.</li>
                <li>Minute 7 to 11. One sentence you could read next week with the chart closed.</li>
                <li>Minute 11 to 12. Save, then close the platform if it is still open. The row is finished when the file is saved, not when you feel finished.</li>
              </ol>
              <p>
                A drive home from DIFC, Business Bay, the Marina, or Palm Jumeirah is not one of those minutes. Write when you are stopped. The same is true of a week spent partly in Abu Dhabi: the clock is still Gulf Standard Time, and the file is still the one file.
              </p>

              <h2>A session with no ticket is still a row</h2>
              <p>
                Missing is reserved for a day you did not write. If you sat down, watched one symbol, and placed nothing, write the row. The sentence can be &quot;No ticket. The plan was to stay flat, and I stayed flat.&quot; Or it can be &quot;No ticket. I had no plan line, so followed is no.&quot; Treating that evening as a blank teaches the weekly review that you were absent. You were not.
              </p>
              <p>
                Four shapes cover most of &quot;followed: no&quot; without turning the sentence into a new method. The stop was moved after the click. The size was changed after the click. A second symbol was opened. There was no plan line before the click. Pick the one that happened. If two happened, write the one you would want read aloud in the next private hour, and leave the other for the next row if it is still true.
              </p>

              <h2>Copy three lines, not the archive</h2>
              <p>
                The private hour can read a sentence. It cannot read a year. Before you book, copy three lines into the message: the symbol, demo or live, and the sentence from the row you want discussed. Add two times you can keep. The shape of that sitting is{" "}
                <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>. The fifteen minutes immediately after the sitting, which is how the next row starts, is{" "}
                <Link href="/blog-after-private-forex-lesson-dubai">the note after a private forex lesson</Link>. If two people who already decide together will both be present, say so in that same message. That booking is{" "}
                <Link href="/blog-private-forex-hour-two-decision-makers-dubai">a private forex hour for two decision-makers</Link>.
              </p>
              <p>
                Do not paste the broker statement under the three lines. Statements live in the other folder, described on the record-keeping page. The journal remains the decision. The statement remains the document the broker produced.
              </p>

              <h2>The first fourteen evenings</h2>
              <p>
                A system that starts with a perfect template dies on evening four. Use a fortnight as a trial of the file, not as a trial of your trading. The job is to learn whether you can open the note when you are tired.
              </p>
              <ol>
                <li>Evenings 1 and 2. Write the location line and the five column names. If you sat down, add one row. If you did not, write missing and the date in Gulf Standard Time.</li>
                <li>Evenings 3 to 6. One symbol a night. A second symbol waits. Demo rows stay under the demo heading.</li>
                <li>Evening 7. Before the weekly review, look at the platform history and see whether every live ticket has a row. You are counting gaps. You are not inventing a new column.</li>
                <li>Evenings 8 to 13. Keep the twelve-minute clock. If a DIFC day, a site day, or a flight deletes the block, the next honest evening gets the word missing. Do not rebuild the lost day from memory on Sunday.</li>
                <li>Evening 14. Read the fortnight once. If you cannot find Tuesday&apos;s sentence without scrolling through pictures, the location line is still wrong. Fix that line. Leave the columns as they are.</li>
              </ol>
              <p>
                A fortnight of missing lines is a fact about the diary. It is a reason to read{" "}
                <Link href="/blog-executive-forex-study-schedule-dubai">how to fit forex learning around a busy executive schedule</Link>, not a reason to add software. If the whole month stays blank, the next note is{" "}
                <Link href="/blog-return-private-forex-mentorship-dubai">returning to private forex mentorship after a gap</Link>. The five columns do not change to make the gap look smaller.
              </p>

              <h2>Open the file before a free demo</h2>
              <p>
                A <Link href="/free-demo">free demo class</Link> is a look at how an hour is taught. It is not a journal workshop. If you already have rows, put three lines in the message: the symbol, demo or live, and the sentence you want read. If the note is empty, say that the file has just been started. The teacher can still open one chart. The demo does not need the archive, the password, or the broker statement. Statements live in the other folder, on{" "}
                <Link href="/blog-forex-tax-record-keeping-uae">forex record-keeping habits for UAE traders</Link>. That page is not tax advice.
              </p>
              <p>
                After the demo, the same twelve minutes still apply. The four lines immediately after a paid private sitting are{" "}
                <Link href="/blog-after-private-forex-lesson-dubai">the fifteen minutes after a private forex lesson</Link>. The words inside a single row, when you have more time than twelve minutes, are{" "}
                <Link href="/blog-forex-trading-plan-uae">a forex trading plan and journal</Link>. The weekly meeting with the rows is{" "}
                <Link href="/blog-forex-performance-review-dubai">a weekly performance review</Link>. The shared syllabus, if you want a group seat rather than a file read, is on the <Link href="/courses">courses page</Link>. Training starts from AED 2,000. Ask for the fee in AED for the format you named.
              </p>

              <h2>Ask for the file to be read with you</h2>
              <p>
                You can keep the system alone. If you want the sentences watched, enquire. Name the symbol, demo or live, private or group, Dubai or online, and the few minutes you will use to write the row. Ask for the fee in AED.
              </p>
              <p>
                Use the <Link href="/contact">contact page</Link>, the chat on this site, or{" "}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp +971 55 904 7030
                </a>
                . The academy is open 24/7. The classroom is in Dubai, UAE. Ask for directions on WhatsApp after a time is agreed. A 5.0 Google rating from 30+ reviews describes the academy. It is not a line in your journal. How to read that listing is on the <Link href="/success-stories">reviews page</Link>.
              </p>
              <h2>Questions about the journal system</h2>
              <FaqList items={journalFaq} />
              <AcademyLinks lead="The class that can read the file with you is the" />
              <PostCta path="/blog-trading-journal-system-dubai" />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.metatrader]}
          englishVideos={mt5English ? [mt5English] : []}
          title="See where the account history sits"
          intro="The English lesson, from Equity Global English, walks through opening a broker account and using MetaTrader 5. The Malayalam tab is the Equity Global MT5 tutorial. The history on the platform is the check for missing journal rows. The recording is a preview of the platform, not a journal and not a result."
        />
      </main>

      <Footer />
    </>
  );
}
