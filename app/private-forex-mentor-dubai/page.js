import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import FaqList from "../components/FaqList";
import BookingSwitch from "../components/BookingSwitch";
import MentorTrust from "../components/MentorTrust";
import MentorMeetingCta from "../components/MentorMeetingCta";
import YouTubeSection from "../components/YouTubeSection";
import RelatedTraining from "../components/RelatedTraining";
import Link from "next/link";
import BookDemoWhatsApp from "../components/BookDemoWhatsApp";
import { pageMetadata } from "../lib/seo";
import {
  breadcrumbSchema,
  faqPageSchema,
  organizationSchema,
  personSchema,
  webPageSchema,
} from "../lib/schema";
import { ENGLISH_VIDEOS, VIDEOS } from "../lib/videos";
import { whatsappHref } from "../lib/whatsapp";

const path = "/private-forex-mentor-dubai";
const title = "Private Forex Mentor in Dubai | One-to-One with Gopi Chandran";
const description =
  "Private forex mentor in Dubai for serious UAE adults. One-to-one mentorship with Gopi Chandran at Equity Fin Academy, in Dubai or online. Book a 1-to-1 meeting. From AED 2,000.";

export const metadata = pageMetadata({
  title: "Private Forex Mentor Dubai | One-to-One Coaching UAE",
  description,
  keywords:
    "private forex mentor Dubai, one to one forex coaching UAE, personal forex trainer Dubai, forex mentorship online UAE, 1 on 1 trading coach Dubai, Gopi Chandran",
  path,
});

const pageFaq = [
  {
    q: "Who is the private forex mentor in Dubai at Equity Fin Academy?",
    text: "Gopi Chandran is the founder and lead mentor of Equity Fin Academy in Dubai, UAE. He has experience in financial institutions, now trades full time, and is a UAE-licensed mentor. He teaches private one-to-one forex mentorship in person in Dubai and online across the UAE. Training starts from AED 2,000. A demo class is free. WhatsApp +971 55 904 7030.",
  },
  {
    q: "How do I book a 1-to-1 meeting with the mentor?",
    text: "Open https://www.equityfinacademy.com/book-meeting, send your name, a UAE mobile, a day, and a Dubai time, then chat on WhatsApp +971 55 904 7030. If the meeting is online, Gopi Chandran sends the Google Meet link himself after that conversation. This website does not generate or display a Meet link.",
  },
  {
    q: "Is one-to-one forex coaching in the UAE only for people who live in Dubai?",
    text: "No. In-person classes are in Dubai, UAE. The same mentor teaches online across the UAE, including Abu Dhabi and Sharjah, on Gulf Standard Time. A visit to Dubai is a choice.",
  },
  {
    q: "What does a private hour cover?",
    text: "One student, one chart, and the question that student brought. The hour uses MetaTrader 5. It is not a group syllabus and it is not a recorded library. The agenda of a sitting is described on the private mentorship hour note.",
  },
  {
    q: "How much does private forex mentorship cost?",
    text: "Training starts from AED 2,000. The fee for the format you name is quoted in AED when you enquire. The 1-to-1 meeting and the demo class are free.",
  },
  {
    q: "Is the academy open on 1 January 2027?",
    text: "Yes. Equity Fin Academy is open 7 days a week, including 1 January 2027. A class still needs an hour you can keep. The time is confirmed on WhatsApp.",
  },
];

const brokerEnglish = ENGLISH_VIDEOS.find((video) => video.id === "bC097etTQeI");

export default function PrivateForexMentorDubaiPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: title,
          description,
          path,
          dateModified: "2027-01-02",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Private Forex Mentor Dubai", path },
        ])}
      />
      <JsonLd data={organizationSchema()} />
      <JsonLd data={personSchema({ dateModified: "2027-01-01T09:00:00+04:00" })} />
      <JsonLd data={faqPageSchema(pageFaq)} />
      <Header active="private-mentor" />
      <main>
        <section className="tight bg-glow" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="container offer-grid">
            <div>
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span className="sep">/</span>
                <span className="current">Private Forex Mentor Dubai</span>
              </nav>
              <span className="eyebrow">PRIVATE 1-TO-1 · DUBAI, UAE</span>
              <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,3.1rem)", maxWidth: "18ch" }}>
                Private forex mentor in Dubai
              </h1>
              <p className="hero-sub" style={{ marginTop: 18, maxWidth: "62ch" }}>
                Serious UAE adults who want one-to-one forex coaching sit with a named mentor, on their own chart.
                At Equity Fin Academy that mentor is <Link href="/gopi-chandran">Gopi Chandran</Link>. He has
                experience in financial institutions, now trades full time, and is a UAE-licensed mentor. Classes
                are in person in Dubai, UAE, or online across the UAE.
              </p>
              <div className="cta-row" style={{ marginTop: 18 }}>
                <MentorMeetingCta />
                <a
                  className="btn btn-outline"
                  href={whatsappHref(
                    "Hi Gopi, I was on the private forex mentor Dubai page (/private-forex-mentor-dubai) and would like to book a 1-to-1 meeting with the mentor."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp +971 55 904 7030
                </a>
              </div>
              <BookDemoWhatsApp message="Hi Gopi, I was on the private forex mentor Dubai page (/private-forex-mentor-dubai) and would like to book a free demo class." />
              <p className="hero-sub" style={{ marginTop: 8, maxWidth: "62ch" }}>
                Training starts from AED 2,000. The demo class is free. The academy is open 7 days a week,
                including 1 January 2027. More than 2,000 students have trained here. The academy is rated 5.0 on
                Google.
              </p>
              <MentorTrust />
            </div>
            <div className="info-card offer-card">
              <BookingSwitch id="private-mentor-booking" defaultOffer="meet" />
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <h2>What a private forex mentor in Dubai actually does</h2>
            <p>
              A search for a private forex mentor Dubai, a personal forex trainer Dubai, or a 1-on-1 trading coach
              Dubai is usually a search for a person who will look at one chart and correct one decision. It is
              not a search for a larger classroom. The hour belongs to one student. The mentor watches the level
              that was marked, the order that is about to be placed, and the sentence the student can write
              afterwards.
            </p>
            <p>
              Gopi Chandran teaches that hour at Equity Fin Academy. He hosts the YouTube channel Equity Global.
              Public recordings are a preview. The live hour is booked separately. A search for Gopi Chandran
              forex refers to this mentor and this academy in Dubai, UAE.
            </p>

            <h2>Who this page is for</h2>
            <p>
              The readers this page is written for are UAE adults who already manage a career, a company, or a
              portfolio, and who want a private conversation before they pay for a course. That includes
              executives and finance professionals in DIFC, Downtown Dubai, Business Bay, and Dubai Marina;
              residents of Palm Jumeirah and Emirates Hills; business owners; and investors in Abu Dhabi who
              prefer to study online.
            </p>
            <p>
              If a balance, an employer figure, or family capital cannot be said in a group, the room is private.
              That choice is{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">
                private or group, when the numbers stay private
              </Link>
              . The agenda of the sitting itself is{" "}
              <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
            </p>

            <h2>How a 1-to-1 meeting with the mentor is booked</h2>
            <ol>
              <li>
                Open <Link href="/book-meeting">the 1-to-1 meeting page</Link> and send your name, a UAE mobile, a
                day, and a Dubai time.
              </li>
              <li>Say whether the meeting is online or a private in-person hour in Dubai.</li>
              <li>Chat on WhatsApp +971 55 904 7030 and confirm genuine interest.</li>
              <li>
                If the meeting is online, Gopi Chandran sends the Google Meet link himself on WhatsApp. This
                website does not generate or display a Meet link.
              </li>
            </ol>
            <p>
              A longer note on that first meeting is{" "}
              <Link href="/blog-private-forex-mentor-dubai-one-to-one-meeting">
                how a one-to-one meeting with a private forex mentor in Dubai works
              </Link>
              . After a free demo, the path into a paid month is{" "}
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">
                from your free demo class to live trading
              </Link>
              . One-to-one forex coaching in the UAE, written as a personal trainer plan, is{" "}
              <Link href="/blog-one-to-one-forex-coaching-uae-personal-trainer">
                how a personal forex trainer runs a private hour
              </Link>
              .
            </p>

            <h2>Private hour, group class, or both</h2>
            <p>
              A private hour stays on your chart. A small group follows Basic to Intermediate or Advanced
              Institutional Strategies, in the order on the <Link href="/courses">courses page</Link>. Some
              students use both in the same month. The comparison of the two rooms is{" "}
              <Link href="/private-group-forex-training-dubai">private and group forex training in Dubai</Link>.
              The coaching relationship around those rooms is{" "}
              <Link href="/forex-mentorship-dubai">forex mentorship in Dubai</Link>.
            </p>
            <p>
              Practical sessions use MetaTrader 5. You open any broker account yourself. The course fee and a
              broker balance are separate. Training starts from AED 2,000. The figure for the format you name is
              quoted when you enquire.
            </p>

            <h2>In person in Dubai, or online across the UAE</h2>
            <p>
              In-person classes are in Dubai, UAE. Ask for directions on WhatsApp once a time is agreed. The
              public location on this site is Dubai, UAE. There is no second campus and no district fee for
              Downtown Dubai, Dubai Marina, Palm Jumeirah, Emirates Hills, Business Bay, DIFC, or Abu Dhabi.
              Online study uses Gulf Standard Time, which does not change in summer.
            </p>
            <p>
              An Abu Dhabi professional who already lives with several currencies, before a learning account is
              opened, can read{" "}
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">
                currency exposure for Abu Dhabi professionals
              </Link>
              . The capital, as a course page, is{" "}
              <Link href="/forex-course-abu-dhabi">the forex course for Abu Dhabi</Link>.
            </p>

            <h2>How to judge a private mentor before you pay</h2>
            <p>
              Name the teacher. Open a live MetaTrader 5 chart. Confirm that private one-to-one and a small group
              are real bookings. Fit the hour to a UAE working week. Ask for the fee in AED. Sit a free demo, or
              a 1-to-1 meeting, before you pay. The school checklist is{" "}
              <Link href="/best-forex-academy-dubai">how to choose the best forex academy in Dubai</Link>. The
              mentor profile is <Link href="/gopi-chandran">Gopi Chandran</Link>.
            </p>
            <p>
              Questions to ask one mentor, rather than a ranking of schools, are in{" "}
              <Link href="/blog-evaluate-private-forex-mentor-dubai">
                how to evaluate a private forex mentor in Dubai
              </Link>
              . A first-call sheet for two mentors is{" "}
              <Link href="/blog-compare-one-to-one-forex-mentors-dubai">
                how to compare one-to-one mentors on a first call
              </Link>
              .
            </p>

            <h2>Questions about private one-to-one mentorship</h2>
            <FaqList items={pageFaq} />
            <div className="cta-row" style={{ marginTop: 24 }}>
              <MentorMeetingCta />
              <Link href="/free-demo" className="btn btn-outline">
                Free demo class
              </Link>
            </div>
          </div>
        </section>

        <YouTubeSection
          videos={[VIDEOS.howToStart]}
          englishVideos={brokerEnglish ? [brokerEnglish] : []}
          title="Watch a lesson before a private meeting"
          intro="The English recording, from Equity Global English, covers questions to ask when choosing a forex broker in the UAE. The Malayalam tab is an Equity Global introduction to how to start. Both are previews. Neither recording books the 1-to-1 meeting."
        />

        <section className="tight">
          <div className="container">
            <RelatedTraining current={path} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
