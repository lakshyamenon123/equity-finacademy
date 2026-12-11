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

const path = "/blog-forex-course-lump-sum-business-owners-dubai";
const headline = "A Forex Course for Dubai Business Owners with a Lump Sum to Allocate";
const description =
  "A one-page split before a forex course in Dubai: commitments, the course fee, and a learning balance from one sum. From AED 1,500.";

const lumpFaq = [
  {
    q: "Is this the same note as the personal capital map?",
    text: "No. The personal capital map is three lines about your life: living costs, capital an adviser already runs, and a learning sleeve. This page is the arithmetic of one transfer that has already arrived in your own name. Write the map if you have not. Write this page when the question is a single sum.",
  },
  {
    q: "Can the lump sum be company cash?",
    text: "No. Company cash stays in the company. If the transfer is still in the operating account, or if you would need the board or a partner to release it, do not name it as the learning balance. Move nothing until it is personal money you can describe in one line.",
  },
  {
    q: "Does the course require me to deposit the rest of the sum with a broker?",
    text: "No. The course fee and any broker balance are separate. Training starts from AED 1,500, and the figure for a private hour or a group seat is quoted in AED when you ask. The learning balance on this page can be zero. You can study on a demo.",
  },
  {
    q: "The money has not arrived yet. Can I still book?",
    text: "You can ask about a demo and about times you can keep. Leave the four lines blank until the transfer is in the personal account and you have subtracted what is already promised. A figure you hope to receive is not a line on this page.",
  },
];

const brokerEnglish = ENGLISH_VIDEOS.find((video) => video.id === "bC097etTQeI");

export const metadata = pageMetadata({
  title: "Lump-Sum Forex Course for Dubai Business Owners",
  description,
  keywords:
    "forex course Dubai business owners, lump sum forex training Dubai, allocate capital forex course UAE, private forex classes for founders Dubai",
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

export default function LumpSumForexCoursePost() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={faqPageSchema(lumpFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Lump Sum Before a Forex Course", path },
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
              <span className="current">Lump Sum Before a Forex Course</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">LUMP SUM</span>
              <h1>{headline}</h1>
              <AuthorByline detail="11 Dec 2026 · 12 min read" />

              <p>
                A dividend has been paid into your personal account. A bonus has cleared. A sale has completed and the proceeds are already yours. You want a forex course in Dubai, and the sum is large enough that a vague &quot;I will put some aside&quot; will not survive the first week of the business. This page is the split you write before you enquire.
              </p>
              <p>
                It is not the{" "}
                <Link href="/blog-personal-capital-map-before-forex-dubai">personal capital map</Link>. That note is three lines about a life: living costs, capital an adviser already runs, and a learning sleeve. It is not{" "}
                <Link href="/blog-forex-trading-business-owners-uae">forex education for business owners</Link>, which separates company cash from a short study week. It is not the weekly loss line in{" "}
                <Link href="/blog-forex-risk-framework-business-owners-dubai">the risk framework for business owners</Link>, and it is not{" "}
                <Link href="/blog-forex-position-sizing-high-capital-uae">position sizing</Link>. Those pages start after this one has a number. If the money is a flat, or a share account you already hold, read{" "}
                <Link href="/blog-forex-course-stocks-property-investors-dubai">the note for stock and property investors</Link> before you treat the asset as cash.
              </p>

              <h2>Write four lines, in this order</h2>
              <p>
                Use dirhams. If the transfer arrived in another currency, convert it at the rate your bank shows on the day you write, and keep the bank&apos;s figure. Do not use a rate you remember from a meeting.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th>What you write</th>
                      <th>What does not belong on the line</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>The sum</td>
                      <td>The amount that has arrived, the date, and the account. Personal name, not the company.</td>
                      <td>A forecast of a later dividend. Money still in the operating account. A loan you would draw to make the number larger.</td>
                    </tr>
                    <tr>
                      <td>Already promised</td>
                      <td>A family transfer, a tax reserve your adviser told you to keep, a bill this sum was meant to pay.</td>
                      <td>A round number you chose so the remainder looks generous. Subtract the real commitments first.</td>
                    </tr>
                    <tr>
                      <td>Course fee</td>
                      <td>Leave this blank until the academy quotes the format you asked for, in AED.</td>
                      <td>A broker deposit. Training starts from AED 1,500. That is a starting point, not the quote for your hour.</td>
                    </tr>
                    <tr>
                      <td>Learning balance</td>
                      <td>What, if anything, may later sit on a demo or at a broker you open yourself. Zero is an allowed answer.</td>
                      <td>The rest of the sum, by default. The remainder can stay in the personal account and never be named in the enquiry.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The course fee comes off the remainder, not off the learning balance. They are two transfers. One pays for teaching. The other, if you choose a live account later, is money at a broker. Practical sessions at the academy use StarTrader, regulated by the UAE Securities and Commodities Authority, on MetaTrader 5. You open that account yourself if you choose to. The academy does not take the password and does not move the sum.
              </p>

              <h2>A labelled illustration, not a sum to copy</h2>
              <p>
                Replace every figure. The columns are the point. The amounts are not a client, and they are not a size the academy recommends.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th>Illustration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>The sum</td>
                      <td>AED 200,000 arrived on 2 December in a personal account, from a dividend already paid.</td>
                    </tr>
                    <tr>
                      <td>Already promised</td>
                      <td>AED 40,000 is a family transfer you have already agreed. AED 160,000 remains.</td>
                    </tr>
                    <tr>
                      <td>Course fee</td>
                      <td>Blank. You will ask for a private hour or a group seat. The published starting point is AED 1,500. The quote names the format.</td>
                    </tr>
                    <tr>
                      <td>Learning balance</td>
                      <td>AED 15,000, which you are willing to use on a demo first. The other AED 145,000 is not part of the enquiry.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                If you cannot name the promised line, stop. A bonus that is already assigned to school fees or to a supplier is not a lump sum for a course. How a learning slice becomes a volume, after you can point at a stop, stays in the position-sizing note. This page does not choose a lot.
              </p>

              <PostCta path={path} placement="mid" />

              <h2>What the first message should contain</h2>
              <p>
                Send the decision, not the balance sheet. A usable message: &quot;I am a business owner in Dubai. A personal transfer has arrived and I have written what is already promised. I want a forex course. Private hour if the time works, otherwise a group. I can do Tuesday after 7:30pm Gulf Standard Time, in Dubai, or online. Please quote the fee in AED for that format. My learning balance may stay on a demo.&quot;
              </p>
              <p>
                Change the day, the district, and the format so they are yours. Do not attach the company accounts, the sale contract, or a broker password. If two people must agree before the sum can be used, name both people and read{" "}
                <Link href="/blog-private-forex-hour-two-decision-makers-dubai">a private hour for two decision-makers</Link> before you book a one-to-one seat.
              </p>
              <p>
                The teacher is <Link href="/gopi-chandran">Gopi Chandran</Link>. The topic order is on the <Link href="/courses">courses page</Link>: Basic to Intermediate, then Advanced Institutional Strategies. A private hour stays on your chart. A group hour follows that list with other students. The split between the rooms is{" "}
                <Link href="/blog-private-vs-group-forex-classes-dubai">private versus group classes in Dubai</Link>. Whether a currency market belongs beside capital you already hold is{" "}
                <Link href="/blog-forex-portfolio-diversification-uae">forex beside a portfolio</Link>, which is a different question from how to split one transfer.
              </p>

              <h2>Where the hour sits in a founder&apos;s week</h2>
              <p>
                Name two times in the next fortnight, in Gulf Standard Time, before you ask anyone to hold a seat. A Sunday-to-Thursday business often means a weekday evening, or a weekend hour used to review a chart you have already marked. The forex market is shut from Saturday morning until Monday morning, UAE time. A weekend sitting can still be a lesson. It is not the London open.
              </p>
              <p>
                If the week will not repeat, say so in the same message. The note for that diary is{" "}
                <Link href="/blog-forex-coaching-entrepreneurs-flexible-week">private forex coaching for an irregular week</Link>. How a full executive week places one hour is{" "}
                <Link href="/blog-executive-forex-study-schedule-dubai">the executive study schedule</Link>. The fee discussion, including what a quote in AED should name, is on{" "}
                <Link href="/forex-course-fees-dubai">forex course fees in Dubai</Link>.
              </p>
              <p>
                Classes are in person in Dubai, UAE, and live online across the UAE. Students join from Downtown Dubai, Business Bay, DIFC, Dubai Marina, Palm Jumeirah, and Abu Dhabi. There is no campus in each district and no fee that changes with the neighbourhood. Ask for directions on WhatsApp after a time is agreed. The published location is Dubai, UAE.
              </p>

              <h2>If the sum is still mixed with the business</h2>
              <p>
                Do not book a course in order to sort the accounts. If the transfer is in the company, if a partner has not agreed, or if the operating account would feel the withdrawal, the four lines are not ready. Keep the study on a demo, and keep the company cash where it is. The page that draws that boundary is the business-owners note linked above. The weekly line that a tight month is not allowed to rewrite is the risk framework.
              </p>
              <p>
                When the four lines exist, send them from the <Link href="/contact">contact page</Link> or WhatsApp +971 55 904 7030. A <Link href="/free-demo">free demo class</Link> is a look at the teaching. It does not need the size of the sum. Say that the learning balance is still a blank if that is true. The catalogue of the other notes is the <Link href="/blog">blog</Link>.
              </p>

              <h2>Questions about a lump sum</h2>
              <FaqList items={lumpFaq} />
              <AcademyLinks lead="The school pages, once the four lines are written, are the" />
              <PostCta path={path} />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.whatIsForex]}
          englishVideos={brokerEnglish ? [brokerEnglish] : []}
          title="A broker question, after the split is written"
          intro="The English lesson, from Equity Global English, is about questions to ask when choosing a forex broker in the UAE. Watch it after the four lines exist, if a learning balance will later sit at a broker you open yourself. It does not choose the size of the sum. The Malayalam tab is an Equity Global introduction to what forex trading is. Neither recording is the course in Dubai."
        />
      </main>

      <Footer />
    </>
  );
}
