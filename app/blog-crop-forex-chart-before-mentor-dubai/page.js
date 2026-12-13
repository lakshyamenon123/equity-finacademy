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

const path = "/blog-crop-forex-chart-before-mentor-dubai";
const headline = "What to Crop Before You Send a Forex Chart to a Mentor in Dubai";
const description =
  "Crop the balance, the login, and the account number off a MetaTrader 5 screenshot before a private forex hour in Dubai. Leave the mark.";

const mt5English = ENGLISH_VIDEOS.find((video) => video.id === "ssUPlUHnDLo");
const whatsapp = whatsappHref(
  "Hi Gopi, I would like a private forex hour. I will send one cropped chart: the symbol, the timeframe, and the mark. No balance and no login."
);

const cropFaq = [
  {
    q: "Is this the same note as the file of results for a private hour?",
    text: "No. The results file is one symbol, a date range, four counts from your own history, and one question, for a sitting in which a mentor looks at what you already did. This page is the image you attach. The counts can stay in words. The screenshot should not carry the balance, the equity, or the account number that sat beside those counts.",
  },
  {
    q: "Can an assistant send the chart from a work phone?",
    text: "An assistant may send the day-before note for a place and a time that are already agreed. An assistant should not forward a chart from a company group, a client thread, or a phone that also holds employer messages. If the image cannot be cropped on a personal phone, send the sentence instead of the image.",
  },
  {
    q: "I work in DIFC and the chart is on my desk machine. What do I send?",
    text: "If that machine is the employer's, do not photograph it. Open the same symbol on a personal laptop or a personal phone, on a demo or on an account you are free to discuss, and crop that window. A job in finance does not change the two tracks. It does change which screen is safe to share.",
  },
  {
    q: "What if the mark is on gold, or on a share, rather than a currency pair?",
    text: "The crop is the same. Leave the symbol name, the timeframe, and the mark. Take off the balance and the login. Say in the message whether the chart is a currency, XAUUSD, or a share, so the hour opens the market you meant. The course still follows Basic to Intermediate, then Advanced Institutional Strategies.",
  },
];

export const metadata = pageMetadata({
  title: "Crop a Forex Chart Before a Private Hour in Dubai",
  description,
  keywords:
    "private forex mentorship Dubai, send a chart to a forex mentor, one to one forex classes Dubai, MetaTrader 5 screenshot, executive forex training DIFC",
  path,
  type: "article",
});

const postSchema = articleSchema({
  headline,
  description,
  path,
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  type: "BlogPosting",
});

export default function CropForexChartBeforeMentor() {
  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={faqPageSchema(cropFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Crop the Chart", path },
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
              <span className="current">Crop the Chart</span>
            </nav>

            <div className="blog-article">
              <span className="eyebrow">THE CROP</span>
              <h1>{headline}</h1>
              <AuthorByline detail="13 Dec 2026 · 12 min read" />

              <p>
                A private hour is easier to teach when the mentor can see the mark you drew. It is harder to teach, and worse for you, when the screenshot also shows the balance, the account number, and a login you use at work. This page is the crop: what stays in the image, what comes off, and which phone sends it.
              </p>
              <p>
                It is not the file of counts for{" "}
                <Link href="/blog-one-to-one-forex-mentor-review-results-abu-dhabi-difc">a mentor reviewing results you already have</Link>. It is not the choice of room in{" "}
                <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">when the numbers should stay out of a group</Link>. It is not the calendar title in{" "}
                <Link href="/blog-private-executive-forex-mentorship-diary-dubai">the hold for a private executive hour</Link>, and it is not the place note in{" "}
                <Link href="/blog-confirm-private-forex-hour-day-before-dubai">how to confirm the hour the day before</Link>. Those pages decide the sitting. This page decides the picture.
              </p>
              <p>
                The teacher is <Link href="/gopi-chandran">Gopi Chandran</Link>. The classroom is in Dubai, UAE. Online study uses the same instructor and Gulf Standard Time. The academy is open 24/7. A fast reply does not mean an uncropped window is welcome.
              </p>

              <h2>What stays in the image</h2>
              <p>
                One image is enough. It should be readable on a phone without zooming into a password. If you need a second image, it is the same symbol on a second timeframe, and it is cropped the same way.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Leave this visible</th>
                      <th>Why the hour needs it</th>
                      <th>How to write it if the crop fails</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>The symbol name, as MetaTrader 5 prints it.</td>
                      <td>The hour opens one chart. A second market waits for another sitting.</td>
                      <td>&quot;EURUSD&quot; or &quot;XAUUSD&quot; in the message. Not &quot;the usual one.&quot;</td>
                    </tr>
                    <tr>
                      <td>The timeframe button that is selected.</td>
                      <td>A mark on the one-hour chart is a different sentence from the same mark on the daily.</td>
                      <td>Name the button: &quot;H1&quot; or &quot;D1.&quot;</td>
                    </tr>
                    <tr>
                      <td>The mark you drew, and enough candles around it to see the swing.</td>
                      <td>The question of the hour is that mark. A bare line with no candles cannot be discussed.</td>
                      <td>One sentence: where the mark sits, and what you think it is doing.</td>
                    </tr>
                    <tr>
                      <td>A date you can read, in Gulf Standard Time.</td>
                      <td>A chart from last month is a different conversation from this morning.</td>
                      <td>The date in the message, even when the image shows it.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The window those labels live in is{" "}
                <Link href="/blog-mt5-order-ticket-dubai">the MT5 order ticket</Link>. You do not need the ticket filled in. You need to know which corner of the screen holds the symbol, so you can cut the rest. If the platform is not on the personal machine yet, install it before you crop. The steps are{" "}
                <Link href="/blog-start-forex-trading-uae-mt5">how to start with MT5</Link>.
              </p>

              <h2>What comes off before you send</h2>
              <p>
                Crop with the photo tool until the rows below are gone. A finger over the number is not a crop. A smudge over the number is not a crop. If any of those rows is still in the frame, do not send that image.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Remove this</th>
                      <th>Where it usually sits</th>
                      <th>What to do instead</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Balance, equity, free margin, and any profit figure.</td>
                      <td>The top bar, or the trade panel under the candles.</td>
                      <td>Leave the amount unsent. The learning amount, if you have written one, stays in your own note. It is not required for the first crop.</td>
                    </tr>
                    <tr>
                      <td>Account number, server name, and any login field.</td>
                      <td>The account header, and the login window if you photographed that by mistake.</td>
                      <td>Never send a password, a one-time code, or a recovery email. The mentor does not log in for you.</td>
                    </tr>
                    <tr>
                      <td>A book of open positions, especially from work or from a client.</td>
                      <td>The terminal at the bottom of MetaTrader 5.</td>
                      <td>If the chart is an employer chart or a client chart, do not send it. Open a personal demo of the same symbol.</td>
                    </tr>
                    <tr>
                      <td>A statement, a withdrawal screen, or a card number.</td>
                      <td>A second tab you did not mean to include.</td>
                      <td>Close that tab before the screenshot. The course fee and the broker balance are separate. The fee is quoted in AED when you ask.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <PostCta path={path} placement="mid" />

              <h2>Which phone sends it</h2>
              <p>
                Send the image from a personal WhatsApp chat with the academy, or attach it after you have started from the <Link href="/contact">contact page</Link>. Do not drop it into a company group, a family group, or a thread an assistant uses for clients. The calendar invite may name the hour. The image does not belong on that invite. What an assistant may put in the diary is already written on{" "}
                <Link href="/blog-private-executive-forex-mentorship-diary-dubai">the calendar hold</Link>.
              </p>
              <p>
                If you work in DIFC, Business Bay, or Downtown Dubai, the desk machine is often the employer&apos;s. A finance job is a reason to be stricter, not a reason to send more. The private hour for that desk, once the chart is personal, is{" "}
                <Link href="/blog-forex-mentorship-difc-professionals">forex mentorship for DIFC professionals</Link>. What stays with you, and with any adviser, before you pay for a longer seat, is{" "}
                <Link href="/blog-premium-executive-forex-mentorship-dubai">the brief before executive mentorship</Link>.
              </p>
              <p>
                Comparing two mentors is a different job, done on a call before a demo is booked. That sheet is{" "}
                <Link href="/blog-compare-one-to-one-forex-mentors-dubai">how to compare one-to-one mentors on a first call</Link>. The longer list of questions about the teacher is{" "}
                <Link href="/blog-choose-forex-mentor-dubai">how to choose a forex mentor in Dubai</Link>. Neither of those pages needs your screenshot.
              </p>

              <h2>If the crop is not clean, send the sentence</h2>
              <p>
                A usable message with no image: &quot;EURUSD, H1, 13 Dec, Gulf Standard Time. The mark is the high from Tuesday. Question: is that high still the one I should watch on Sunday? Personal demo. Please quote a private hour in AED.&quot;
              </p>
              <p>
                Change the symbol, the day, and the question so they are yours. If you will be in the classroom, say Dubai. If the drive from Palm Jumeirah, Dubai Marina, or DIFC is the part you will cancel, say online. Directions are sent on WhatsApp after a time is agreed. The classroom is in Dubai, UAE. There is no separate fee for a district.
              </p>
              <p>
                Which evening that image is for, when the week mostly repeats and one night may still die, is{" "}
                <Link href="/blog-primary-and-fallback-forex-hour-dubai">a primary hour and a fallback</Link>. Do not use the screenshot to move the time. Do not send a second symbol because the first crop took effort. The topic order, whenever you sit, is on the <Link href="/courses">courses page</Link>. A private hour stays on your chart. A group hour follows that list with other students, and a group does not need this image at all.
              </p>
              <p>
                Training starts from AED 1,500. The figure for a private hour is quoted when you ask. How that quote is discussed is on{" "}
                <Link href="/forex-course-fees-dubai">forex course fees in Dubai</Link>. What the form stores is on the <Link href="/privacy">privacy page</Link>. The rules of a booking are on the <Link href="/terms">terms page</Link>. A <Link href="/free-demo">free demo class</Link> can happen before any chart is sent. The wider relationship is{" "}
                <Link href="/forex-mentorship-dubai">forex mentorship in Dubai</Link>. The catalogue of the other notes is the <Link href="/blog">blog</Link>.
              </p>

              <h2>Questions about the crop</h2>
              <FaqList items={cropFaq} />
              <AcademyLinks lead="The school pages, once the image is clean, are the" />
              <PostCta path={path} />
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.metatrader]}
          englishVideos={mt5English ? [mt5English] : []}
          title="Know the window before you crop it"
          intro="The English lesson, from Equity Global English, walks through opening a broker account and using MetaTrader 5. The Malayalam tab is an Equity Global tutorial for the same platform. Watch the one that matches the machine you will actually use. The recording does not replace the crop, and it does not choose the symbol."
        />
      </main>

      <Footer />
    </>
  );
}
