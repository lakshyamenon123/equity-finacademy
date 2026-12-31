import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "../lib/seo";
import FaqList from "../components/FaqList";
import { mentorFaq } from "../lib/mentorFaq";
import { breadcrumbSchema, faqPageSchema, organizationSchema, personSchema } from "../lib/schema";

export const metadata = pageMetadata({
  title: "About Us — Gopi Chandran, Founder | Equity Fin Academy Dubai",
  description:
    "Equity Fin Academy, forex training academy in Dubai, led by mentor Gopi Chandran. Founder profile, private lessons, and group classes. Open 24/7.",
  keywords:
    "Gopi Chandran trader Dubai, Equity Global YouTube, forex trading mentor Dubai, forex trading instructor UAE, trading academy founder Dubai, about equity fin academy",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <JsonLd data={organizationSchema()} />
      <JsonLd data={personSchema()} />
      <JsonLd data={faqPageSchema(mentorFaq)} />
      <Header active="about" />

      <main>
        <section className="tight bg-glow" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <span className="current">About Us</span>
            </nav>
            <span className="eyebrow">ABOUT THE FOUNDER</span>
            <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,3rem)" }}>
              A forex trading education built on a desk, not a webinar funnel.
            </h1>
            <p className="hero-sub" style={{ marginTop: 18, maxWidth: "68ch" }}>
              Equity Fin Academy, forex training academy in Dubai, led by mentor Gopi Chandran, teaches private
              one-to-one lessons, live trading, and group classes for Dubai, Abu Dhabi, Sharjah, and the UAE.{" "}
              <Link href="/gopi-chandran">Gopi Chandran, forex mentor</Link>.
            </p>
          </div>
        </section>

        <section>
          <div className="container founder-grid">
            <div className="founder-card reveal">
              <div className="founder-mark">
                <Image
                  src="/mentor.jpg"
                  alt="Gopi Chandran, Founder & Lead Instructor at Equity Fin Academy"
                  fill
                  sizes="(max-width: 860px) 100vw, 40vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
              <span className="role">FOUNDER &amp; LEAD INSTRUCTOR</span>
              <h2>Gopi Chandran</h2>
              <p>Founder and lead forex mentor of Equity Fin Academy. More than 2,000 students trained.</p>
              <p>
                <Link href="/gopi-chandran">Gopi Chandran, forex mentor</Link>
              </p>
            </div>

            <div className="reveal">
              <h2 style={{ fontSize: "1.6rem" }}>A single-market focus, taught in plain language</h2>
              <p style={{ maxWidth: "62ch" }}>
                Equity Fin Academy teaches forex in person in Dubai, UAE, and online across the UAE. Lessons are
                private one-to-one or in a group, with live trading sessions. If you want the short version of why
                students choose the academy, see <Link href="/why-choose-us">Why Choose Us</Link>.
                The criteria for the school itself are in{" "}
                <Link href="/best-forex-academy-dubai">what to ask before you book the academy</Link>.
                The topic lists are on <Link href="/courses">forex courses</Link>. Class notes are on the <Link href="/blog">blog</Link>, including{" "}
                <Link href="/blog-forex-training-doctors-engineers-bankers-uae">forex training for doctors, engineers and bankers</Link>,{" "}
                <Link href="/blog-forex-expats-uae-residency-banking">forex for expats in the UAE</Link>,{" "}
                <Link href="/blog-forex-mentorship-vs-self-study-dubai">mentorship compared with self-study and online courses</Link>, and{" "}
                <Link href="/blog-mt5-order-ticket-dubai">the MT5 order ticket</Link>.
                Google reviews are explained on the <Link href="/success-stories">reviews page</Link>. To ask for a seat, use <Link href="/contact">contact</Link>.
                Students in the capital should read the <Link href="/forex-course-abu-dhabi">Abu Dhabi course page</Link> before they travel. Gopi is also an independent introducing broker for Equiti. The review, and the disclosure, are on the{" "}
                <Link href="/equiti-review-uae-gcc">Equiti review for UAE and GCC traders</Link>. Equity Fin Academy is independent of Equiti. Disclosure: I&apos;m an independent introducing broker for Equiti and may earn a commission.
              </p>

              <ul className="credential-list">
                <li>
                  <span className="tag">FOUNDER</span>
                  <span>Gopi Chandran founded Equity Fin Academy and leads the lessons.</span>
                </li>
                <li>
                  <span className="tag">EDUCATION</span>
                  <span>MBA in Finance, providing the theoretical grounding behind the trading framework taught at the academy.</span>
                </li>
                <li>
                  <span className="tag">TEACHING</span>
                  <span>
                    Built the &quot;Equity Global&quot; YouTube channel and live mentorship programme, training more
                    than 2,000 students in forex market structure and risk management.
                  </span>
                </li>
                <li>
                  <span className="tag">FOCUS</span>
                  <span>Forex taught in depth, with the same chart reading applied on MetaTrader 5 to gold, indices, and stocks when that is the symbol in front of you.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div className="stats-strip">
          <div className="container stats-grid">
            <div className="stat-block reveal">
              <span className="value" data-counter="2000" data-suffix="+">2000+</span>
              <span className="label">Students Trained</span>
            </div>
            <div className="stat-block reveal">
              <span className="value" data-counter="200" data-suffix="+">200+</span>
              <span className="label">YouTube reviews</span>
            </div>
            <div className="stat-block reveal">
              <span className="value" data-counter="2" data-suffix="">2</span>
              <span className="label">Course Tracks</span>
            </div>
            <div className="stat-block reveal">
              <span className="value" data-counter="1" data-suffix="">1</span>
              <span className="label">Classroom, in Dubai</span>
            </div>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">JOURNEY</span>
              <h2>From formal finance training to full-time forex trading</h2>
            </div>
            <div className="timeline reveal">
              <div className="timeline-item">
                <span className="tag">EDUCATION</span>
                <h3>MBA in Finance</h3>
                <p>Formal grounding in financial theory, before moving into full-time trading.</p>
              </div>
              <div className="timeline-item">
                <span className="tag">TRADING</span>
                <h3>Forex, taught live</h3>
                <p>Private one-to-one lessons, group classes, and live trading sessions, in Dubai and online across the UAE.</p>
              </div>
              <div className="timeline-item">
                <span className="tag">Equity Global</span>
                <h3>Teaching begins</h3>
                <p>Started the &quot;Equity Global&quot; YouTube channel to teach forex market structure to a wider audience.</p>
              </div>
              <div className="timeline-item">
                <span className="tag">Equity Fin Academy</span>
                <h3>Academy founded</h3>
                <p>Live mentorship and two structured course tracks, in Dubai, UAE, and online across the UAE.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">TEACHING PHILOSOPHY</span>
              <h2>Three principles behind every lesson</h2>
            </div>
            <div className="principle-grid">
              <div className="card reveal">
                <div className="num">01</div>
                <h3>Structure over indicators</h3>
                <p>Market structure is taught before indicators, because indicators describe price and structure explains it.</p>
              </div>
              <div className="card reveal">
                <div className="num">02</div>
                <h3>Risk before reward</h3>
                <p>Position sizing and trading psychology are covered as core curriculum, not an afterthought bolted onto strategy lessons.</p>
              </div>
              <div className="card reveal">
                <div className="num">03</div>
                <h3>Depth over breadth</h3>
                <p>The lesson goes deep on how a chart is read. Forex is the core syllabus. On MetaTrader 5 the same reading is applied to gold, indices, and stocks when that is the symbol in front of you.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <blockquote className="pull-quote reveal">
              <p>
                &quot;I didn&apos;t want to teach shortcuts. I wanted to teach the same market-structure thinking
                used on institutional trading desks — just explained clearly enough that anyone serious about forex
                could apply it.&quot;
              </p>
              <cite>— Gopi Chandran, Founder, Equity Fin Academy</cite>
            </blockquote>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">COMMON QUESTIONS</span>
              <h2>The mentor and the academy</h2>
            </div>
            <FaqList items={mentorFaq} />
          </div>
        </section>

        <section className="tight">
          <div className="container prose-block">
            <span className="eyebrow">CLASS NOTES</span>
            <h2>Read the hour before you book it.</h2>
            <p>
              The two tracks are on <Link href="/courses">forex trading courses in Dubai</Link>. What a programme should contain before you pay, including from Jumeirah, Dubai Hills, Downtown, or the Marina, is{" "}
              <Link href="/blog-premium-forex-programme-dubai">what a premium forex programme should include</Link>. If the private hour has been quiet for weeks, send{" "}
              <Link href="/blog-return-private-forex-mentorship-dubai">the note for returning after a gap</Link>. Which dirhams the hour is allowed to see is{" "}
              <Link href="/blog-personal-capital-map-before-forex-dubai">a personal capital map</Link>.               When those numbers cannot be said in a group, the room is{" "}
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">private rather than group</Link>.
              The agenda of one sitting is{" "}
              <Link href="/blog-private-forex-mentorship-hour-dubai">what one private mentorship hour contains</Link>.
              The sheet for two mentors still on the phone is{" "}
              <Link href="/blog-compare-one-to-one-forex-mentors-dubai">how to compare one-to-one mentors on a first call</Link>.
              Currency an Abu Dhabi professional may already live with is{" "}
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">currency exposure for Abu Dhabi professionals</Link>.
              Questions for one private mentor, and what the first session should include, are in{" "}
              <Link href="/blog-evaluate-private-forex-mentor-dubai">how to evaluate a private forex mentor in Dubai</Link>.
            </p>
            <p>
              A release that falls on the booked day is{" "}
              <Link href="/blog-forex-news-day-private-hour-dubai">a private hour on a news day</Link>. A spouse or CFO who will not attend can read{" "}
              <Link href="/blog-forex-study-note-spouse-cfo-dubai">the one-page study note</Link>. The path from a free demo into a paid month is{" "}
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">from your free demo class to live trading</Link>.
              The catalogue is the <Link href="/blog">blog</Link>.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="cta-banner reveal">
              <div>
                <h2>See what the curriculum actually covers.</h2>
                <p>Two tracks, from candlestick fundamentals to the advanced syllabus. Compare them side by side.</p>
              </div>
              <Link href="/courses" className="btn btn-primary">
                View Courses
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
