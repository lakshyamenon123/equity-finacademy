import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import { absoluteListItem, breadcrumbSchema, faqPageSchema, webPageSchema } from "../lib/schema";
import { absoluteUrl } from "../lib/site";

const blogTitle = "Forex Class Notes for Dubai and the UAE";
const blogDescription =
  "Class notes from a forex training academy in Dubai and the UAE: private hours, executive schedules, and group courses, written before you enquire.";

export const metadata = pageMetadata({
  title: "Forex Class Notes | Dubai and UAE Training Academy",
  description: blogDescription,
  keywords:
    "forex blog Dubai, forex class notes UAE, forex trading articles Dubai, forex education United Arab Emirates, forex course Dubai",
  path: "/blog",
});

const posts = [
  {
    href: "/blog-one-to-one-forex-coaching-uae-personal-trainer",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
      </>
    ),
    cat: "Mentor",
    title: "One-to-One Forex Coaching in the UAE: How a Personal Forex Trainer Runs a Private Hour",
    desc: "One-to-one forex coaching in the UAE, a personal forex trainer in Dubai, and forex mentorship online. Book a 1-to-1 meeting. From AED 2,000.",
    time: "14 min read",
  },
  {
    href: "/blog-forex-trading-course-uae-professionals",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Course",
    title: "Forex Trading Course in the UAE: A First-Month Plan for Professionals in Dubai, Abu Dhabi, and Sharjah",
    desc: "A forex trading course for UAE professionals: one symbol, a live hour, a free demo, and training from AED 2,000. Mentor: Gopi Chandran.",
    time: "14 min read",
  },
  {
    href: "/blog-private-forex-mentor-dubai-one-to-one-meeting",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
      </>
    ),
    cat: "Mentor",
    title: "Private Forex Mentor in Dubai: How a One-to-One Meeting Works Before You Enrol",
    desc: "How serious UAE adults book a private forex mentor in Dubai: the 1-to-1 meeting, WhatsApp, and training from AED 2,000.",
    time: "14 min read",
  },
  {
    href: "/blog-forex-trading-course-dubai-serious-adults",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Course",
    title: "Forex Trading Course in Dubai: What Serious UAE Adults Confirm Before They Enrol",
    desc: "The named mentor, private or group, a free demo, and a 1-to-1 meeting before you pay. Training from AED 2,000.",
    time: "14 min read",
  },
  {
    href: "/blog-stock-market-courses-dubai-equities-or-forex-mentorship",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Stocks",
    title: "Stock Market Courses in Dubai: Equities Class or Multi-Asset Private Mentorship?",
    desc: "How a UAE professional decides between a stock market course in Dubai and forex or multi-asset private mentorship. Free demo. Training from AED 2,000.",
    time: "14 min read",
  },
  {
    href: "/blog-best-forex-mentor-dubai-demo-script",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
      </>
    ),
    cat: "Mentor",
    title: "Best Forex Mentor in Dubai: A 20-Minute Demo Script Before Private 1:1",
    desc: "A timed demo script for executives choosing a private forex mentor in Dubai. What to ask in the first 20 minutes. Free demo. Training from AED 2,000.",
    time: "13 min read",
  },
  {
    href: "/blog-how-to-start-forex-trading-dubai-busy-professional",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Start",
    title: "How to Start Forex Trading in Dubai as a Busy Professional",
    desc: "One symbol, a free demo, and a private hour or a small group around a Sunday-to-Thursday week. Training from AED 2,000. Not a first-month syllabus.",
    time: "13 min read",
  },
  {
    href: "/blog-online-forex-trading-course-uae-live-vs-recorded",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
      </>
    ),
    cat: "Online",
    title: "Online Forex Trading Course in the UAE: Private Live Mentorship vs Recorded Courses",
    desc: "How to tell a live online hour from a recording. Mentor Gopi Chandran. Free demo. Training from AED 2,000. Classroom in Dubai, UAE.",
    time: "13 min read",
  },
  {
    href: "/blog-executive-forex-course-dubai-private-syllabus",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Executive",
    title: "Executive Forex Course in Dubai: A Private Syllabus for Business Owners and DIFC Professionals",
    desc: "What an executive forex course in Dubai should contain: one symbol, a private hour, MetaTrader 5, a free demo, and training from AED 2,000. Not a 2027 calendar.",
    time: "14 min read",
  },
  {
    href: "/blog-investing-classes-dubai-professionals",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
      </>
    ),
    cat: "Investing",
    title: "Investing Classes in Dubai for Professionals Who Already Hold a Portfolio",
    desc: "How a Dubai professional should read a search for investing classes: a chart hour on a share, an index, gold, or forex, kept apart from a portfolio review. Free demo. From AED 2,000.",
    time: "13 min read",
  },
  {
    href: "/blog-january-2027-first-forex-class-dubai",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "January",
    title: "January 2027: How UAE Executives Book a First Forex Class in Dubai After the Year-End Close",
    desc: "What to send this week, how a first forex class in Dubai is held after the year-end close, a free demo, and training from AED 2,000. Not a quarter roadmap.",
    time: "13 min read",
  },
  {
    href: "/blog-forex-mentorship-dubai-traders-already-live-mt5",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Private",
    title: "Forex Mentorship in Dubai for Traders Who Already Have a Live MT5 Account",
    desc: "What to bring to a private hour if you already trade, what stays off the chart, a free demo, and training from AED 2,000.",
    time: "13 min read",
  },
  {
    href: "/blog-best-forex-mentor-dubai-gopi-chandran-mentorship-guide",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Mentor",
    title: "Best Forex Mentor in Dubai: How UAE Professionals Evaluate Gopi Chandran and a Private Mentorship",
    desc: "How affluent UAE professionals evaluate a private forex mentor in Dubai: a free demo with Gopi Chandran, private 1:1 versus a small group from AED 2,000, and scheduling for DIFC, Downtown Dubai, Dubai Marina, Palm Jumeirah, and Abu Dhabi.",
    time: "14 min read",
  },
  {
    href: "/blog-executive-forex-course-dubai-2027-guide",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Course",
    title: "Forex Course in Dubai for 2027: A Practical Guide for UAE Executives and Investors",
    desc: "How UAE executives and investors plan a forex course in Dubai for 2027: private one-to-one versus a small group, an MT5 routine around a career, a free demo, and training from AED 2,000.",
    time: "14 min read",
  },
  {
    href: "/blog-best-forex-training-academy-uae-executive-guide",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Academy",
    title: "Best Forex Training Academy in the UAE: A 2026–2027 Executive Comparison Guide",
    desc: "How UAE executives compare a structured live academy with a recorded-only course, private 1:1 with Gopi Chandran versus a small group, fees from AED 2,000, and a free demo.",
    time: "15 min read",
  },
  {
    href: "/blog-private-forex-classes-dubai-busy-business-owners",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Private",
    title: "Private Forex Classes in Dubai for Busy Business Owners: A Practical One-to-One Guide",
    desc: "How business owners and executives fit private one-to-one forex classes around work and travel: GST overlap windows, a chart routine, and a free demo. From AED 2,000.",
    time: "15 min read",
  },
  {
    href: "/blog-best-forex-academy-dubai-executive-checklist",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Academy",
    title: "Best Forex Academy in Dubai: An Executive Checklist for UAE Professionals",
    desc: "How UAE executives compare forex training academies: private 1:1 mentor access, live-chart teaching, a week you can keep, fees from AED 2,000, and a free demo.",
    time: "14 min read",
  },
  {
    href: "/blog-forex-course-fees-dubai-private-vs-group",
    icon: (
      <>
        <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />
      </>
    ),
    cat: "Fees",
    title: "Forex Course Fees in Dubai (2026–2027): Private 1:1 vs Group Classes",
    desc: "What private 1:1 mentorship and small-group classes include, how to judge value, training from AED 2,000, and a free live demo.",
    time: "13 min read",
  },
  {
    href: "/blog-best-forex-mentor-dubai-how-to-choose",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Mentor",
    title: "How to Choose the Best Forex Mentor in Dubai & UAE: What Serious Traders Look For",
    desc: "A practical evaluation guide: live-chart teaching, private 1:1 or a small group, Dubai session times, a free demo, and training from AED 2,000.",
    time: "14 min read",
  },
  {
    href: "/blog-private-forex-coaching-difc-business-bay-professionals",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Private",
    title: "Private Forex Coaching for DIFC & Business Bay Professionals: Structuring a Disciplined Trading Routine",
    desc: "How executives in DIFC, Business Bay, Downtown Dubai, Dubai Marina, Palm Jumeirah, and Abu Dhabi place a private hour around London and New York overlaps.",
    time: "14 min read",
  },
  {
    href: "/blog-best-forex-academy-dubai-verification-checklist",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Academy",
    title: "How to Vet the Best Forex Academy in Dubai Before You Enrol",
    desc: "A due-diligence checklist: free demo, mentor access, live MT5, private 1:1 or a small group, and fees from AED 2,000.",
    time: "12 min read",
  },
  {
    href: "/blog-executive-private-forex-mentorship-dubai-uae",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Private",
    title: "Executive Private 1:1 Forex Mentorship in Dubai & UAE",
    desc: "Flexible private coaching for business owners and investors on forex and gold. Free demo. From AED 2,000.",
    time: "12 min read",
  },
  {
    href: "/blog-private-one-to-one-forex-training-difc-dubai",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Private",
    title: "Private One-to-One Forex Training in Dubai for DIFC & Business Leaders",
    desc: "How executives in DIFC, Business Bay, Downtown Dubai, Dubai Marina, Palm Jumeirah, and Abu Dhabi book a private hour. Free demo. From AED 2,000.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-course-dubai-free-demo-to-live-trading",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Course",
    title: "Forex Course in Dubai: From Your Free Demo Class to Confident Live Trading",
    desc: "What happens in a free demo, how private and group seats differ, how scheduling works, and training from AED 2,000.",
    time: "12 min read",
  },
  {
    href: "/blog-best-forex-mentor-dubai-executives",
    icon: (
      <>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 18c.6-2.4 2.4-3.5 5-3.5s4.4 1.1 5 3.5" />
        <path d="M15 8h5M17.5 5.5v5" />
      </>
    ),
    cat: "Mentor",
    title: "How to Choose the Best Forex Mentor in Dubai for Executives and Business Owners",
    desc: "What to test in a free demo, how a full week keeps a private hour, and how Gopi Chandran teaches one-to-one and small-group mentorship from AED 2,000.",
    time: "16 min read",
  },
  {
    href: "/blog-best-forex-training-academy-uae-investors",
    icon: (
      <>
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    cat: "Academy",
    title: "Best Forex Training Academy in the UAE: A Practical Guide for Self-Directed Investors",
    desc: "Private 1:1 or a small group, the two course tracks, a fee from AED 2,000, and how a free demo shows the MetaTrader 5 hour.",
    time: "16 min read",
  },
  {
    href: "/equiti-review-uae-gcc",
    icon: <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />,
    cat: "Equiti",
    title: "Equiti Review 2026 for UAE and GCC Traders",
    desc: "Which Equiti entity the introducing-broker link opens, and the account figures to re-check before you deposit.",
    time: "8 min read",
  },
  {
    href: "/how-to-open-equiti-mt5-account",
    icon: <path d="M4 5h16v14H4zM8 9h8M8 13h5" />,
    cat: "Equiti",
    title: "How to Open an Equiti MT5 Account",
    desc: "The portal application, what to prepare, and how to log into MetaTrader 5 with the credentials Equiti sends.",
    time: "8 min read",
  },
  {
    href: "/equiti-gold-trading-kuwait-gcc",
    icon: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 16l-4.9 2.2.9-5.5-4-3.9 5.5-.8z" />,
    cat: "Equiti",
    title: "Trading Gold (XAUUSD) with Equiti on MT5",
    desc: "The published XAUUSD contract size and typical spread, for Kuwait and the rest of the GCC. Re-check them in MT5.",
    time: "8 min read",
  },
  {
    href: "/equiti-uae-sca-vs-seychelles-account",
    icon: <path d="M4 6h16v4H4zM4 14h16v4H4z" />,
    cat: "Equiti",
    title: "Equiti in the UAE: Which Entity Are You Opening?",
    desc: "The UAE SCA-licensed firm and the Seychelles firm behind the introducing-broker link are different contracts.",
    time: "7 min read",
  },
  {
    href: "/equiti-for-traders-kuwait-qatar-oman-bahrain",
    icon: <path d="M4 18V6l8-3 8 3v12l-8 3-8-3z" />,
    cat: "Equiti",
    title: "Equiti for Traders in Kuwait, Qatar, Oman and Bahrain",
    desc: "The entity, the platform, and what this page will not claim about a local licence or a local payment rail.",
    time: "8 min read",
  },
  {
    href: "/blog-choose-forex-mentor-gold-xauusd-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
      </>
    ),
    cat: "Gold",
    title: "How to Choose a Forex Mentor in Dubai for Gold (XAUUSD)",
    desc: "Six questions when the chart is already gold. A private hour can stay on XAUUSD. Training starts from AED 2,000.",
    time: "12 min read",
  },
  {
    href: "/blog-q1-2027-forex-learning-roadmap-dubai-executives",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </>
    ),
    cat: "Q1 2027",
    title: "A Q1 2027 Forex Learning Roadmap for Dubai Executives",
    desc: "January, February, and March for a week that is already full. One symbol, one cadence, a decision in March.",
    time: "12 min read",
  },
  {
    href: "/blog-best-forex-trading-course-abu-dhabi",
    icon: (
      <>
        <path d="M4 18V6l8-3 8 3v12l-8 3-8-3z" />
        <path d="M12 3v18" />
      </>
    ),
    cat: "Abu Dhabi",
    title: "How to Judge the Best Forex Trading Course in Abu Dhabi",
    desc: "Private 1:1, online, or a group for executives and investors in the capital. The classroom is in Dubai, UAE.",
    time: "9 min read",
  },
  {
    href: "/blog-best-forex-institute-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.2-3 3.2-4.5 6-4.5s4.8 1.5 6 4.5" />
      </>
    ),
    cat: "The Institute",
    title: "Questions to Ask Before You Call a Forex Institute the Best in Dubai",
    desc: "What to ask before you enrol, and what private mentorship should include. A free demo comes before the fee.",
    time: "9 min read",
  },
  {
    href: "/blog-evaluate-private-forex-mentor-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.2-3 3.2-4.5 6-4.5s4.8 1.5 6 4.5" />
      </>
    ),
    cat: "The Mentor",
    title: "How to Evaluate a Private Forex Mentor in Dubai",
    desc: "Questions to ask one mentor, and what the first session should include, before a longer seat is booked.",
    time: "13 min read",
  },
  {
    href: "/blog-executive-forex-coaching-business-bay-downtown-dubai",
    icon: (
      <>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M9 20v-6h6v6" />
      </>
    ),
    cat: "Business Bay",
    title: "Executive Forex Coaching for Business Bay and Downtown Dubai",
    desc: "How an owner whose company sits in Business Bay or Downtown Dubai places a private hour around client meetings.",
    time: "12 min read",
  },
  {
    href: "/blog-private-forex-hour-room-difc-marina-palm",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="1.5" />
        <path d="M9 20v-5h6v5M12 8v3" />
      </>
    ),
    cat: "The Room",
    title: "How to Set the Room for a Private Forex Hour Across Dubai",
    desc: "What to shut in DIFC, Downtown Dubai, Business Bay, the Marina, or on Palm Jumeirah before a one-to-one hour starts. A lobby and a car are not rooms.",
    time: "12 min read",
  },
  {
    href: "/blog-risk-budget-forex-wealth-growth-dubai",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M8 12h8M8 15h4" />
      </>
    ),
    cat: "Risk Budget",
    title: "A Risk Budget Before Forex Is Added to Wealth You Want to Grow",
    desc: "Five lines before a learning sleeve sits beside wealth you already manage. A course does not grow a portfolio.",
    time: "12 min read",
  },
  {
    href: "/blog-crop-forex-chart-before-mentor-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 9h8M8 12h5M15 15l3 3" />
      </>
    ),
    cat: "The Crop",
    title: "What to Crop Before You Send a Forex Chart to a Mentor in Dubai",
    desc: "Leave the symbol, the timeframe, and the mark. Take the balance, the login, and the account number off the image before a private hour.",
    time: "12 min read",
  },
  {
    href: "/blog-primary-and-fallback-forex-hour-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16M8 14h4M14 14h2" />
      </>
    ),
    cat: "Fallback",
    title: "A Primary Hour and a Fallback for Forex Study in a Dubai Work Week",
    desc: "One taught hour and one spare review for a week that mostly repeats, so a cancelled evening in DIFC or on the road does not erase the month.",
    time: "12 min read",
  },
  {
    href: "/blog-confirm-private-forex-hour-day-before-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    cat: "Day Before",
    title: "How to Confirm a Private Forex Hour the Day Before in Dubai",
    desc: "Four lines once the hour is already agreed: the place, the same symbol, the question, and the time. For a day that may end in DIFC, Downtown, Business Bay, the Marina, or on Palm Jumeirah.",
    time: "12 min read",
  },
  {
    href: "/blog-week-after-first-private-forex-hour-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4" />
      </>
    ),
    cat: "Next Seat",
    title: "A Week After Your First Private Forex Hour in Dubai",
    desc: "Seven days later, write whether the next seat is another private hour, the group, or neither. The district does not make that choice.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-course-lump-sum-business-owners-dubai",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M8 12h8M8 15h5" />
      </>
    ),
    cat: "Lump Sum",
    title: "A Forex Course for Dubai Business Owners with a Lump Sum to Allocate",
    desc: "Four lines before you enquire: the sum that arrived, what is already promised, a blank course fee, and a learning balance that can be zero.",
    time: "12 min read",
  },
  {
    href: "/blog-one-to-one-forex-mentor-review-results-abu-dhabi-difc",
    icon: (
      <>
        <path d="M4 18V6M4 18h16" />
        <path d="M8 14l3-4 3 2 4-6" />
      </>
    ),
    cat: "Your Results",
    title: "A One-to-One Mentor for Abu Dhabi and DIFC Professionals Reviewing Their Results",
    desc: "One symbol, a date range, four counts from your own history, and one question, before a private hour is booked.",
    time: "13 min read",
  },
  {
    href: "/blog-compare-one-to-one-forex-mentors-dubai",
    icon: (
      <>
        <path d="M8 3h8a2 2 0 012 2v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2z" />
        <path d="M11 18h2" />
      </>
    ),
    cat: "First Call",
    title: "How to Compare One-to-One Forex Mentors in Dubai on a First Call",
    desc: "Six lines you fill twice, before a demo is booked, so two mentors can be compared from the page and not from a tone of voice.",
    time: "13 min read",
  },
  {
    href: "/blog-forex-course-stocks-property-investors-dubai",
    icon: (
      <>
        <path d="M4 20V9l4-2v13M12 20V5l8 3v12" />
        <path d="M14 9h2M14 12h2M14 15h2" />
      </>
    ),
    cat: "Investors",
    title: "A Forex Course for Dubai Investors Who Already Hold Stocks and Property",
    desc: "What the first hours still have to teach when you already hold a flat and a share account, and why the flat is not the learning amount.",
    time: "14 min read",
  },
  {
    href: "/blog-private-forex-training-dubai-marina-jlt",
    icon: (
      <>
        <path d="M4 18h16M6 18V9l6-4 6 4v9" />
        <path d="M10 18v-4h4v4" />
      </>
    ),
    cat: "Dubai Marina",
    title: "Private Forex Training for Dubai Marina and Jumeirah Lakes Towers",
    desc: "Where you will be when the hour starts: online from Marina or JLT, or in the classroom in Dubai on a day you can reach it.",
    time: "12 min read",
  },
  {
    href: "/blog-private-forex-routine-travel-week-dubai",
    icon: (
      <>
        <rect x="4" y="7" width="16" height="11" rx="2" />
        <path d="M8 7V5h8v2M4 12h16" />
      </>
    ),
    cat: "Travel Week",
    title: "A Private Forex Routine for a Week Spent Away from Dubai",
    desc: "The symbol, the question, and the learning amount that travel with you, and when the week is a blank instead of a lesson.",
    time: "12 min read",
  },
  {
    href: "/blog-december-close-private-forex-practice-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16M8 14h8" />
      </>
    ),
    cat: "Year Close",
    title: "A December Close for a Private Forex Practice in Dubai",
    desc: "Four lines before a year-end private hour: the symbol you kept, the weeks you opened it, the blanks, and the question still open.",
    time: "12 min read",
  },
  {
    href: "/blog-pause-personal-forex-coaching-uae",
    icon: (
      <>
        <rect x="7" y="4" width="3.2" height="16" rx="0.6" />
        <rect x="13.8" y="4" width="3.2" height="16" rx="0.6" />
      </>
    ),
    cat: "Planned Gap",
    title: "How to Pause Personal Forex Coaching Before a Planned Gap",
    desc: "The note to send before private or group classes stop for a few weeks, and what you leave unchanged until you return.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-mentorship-self-directed-investors-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Own Capital",
    title: "Forex Mentorship for Investors Who Manage Their Own Capital",
    desc: "One chart, the decision you still make after the lesson, and a private hour in Dubai when no second principal has to agree.",
    time: "13 min read",
  },
  {
    href: "/blog-vip-one-to-one-forex-programme-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16M8 14h4" />
      </>
    ),
    cat: "Busy Month",
    title: "A VIP One-to-One Forex Programme for a Month You Can Keep",
    desc: "One private sitting, the same two tracks, and the weeks between that you review yourself or leave blank.",
    time: "12 min read",
  },
  {
    href: "/blog-private-executive-forex-mentorship-diary-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </>
    ),
    cat: "Executive Mentorship",
    title: "The Calendar Hold for a Private Executive Forex Mentorship",
    desc: "The title, who is invited, Dubai or online, and one sentence in the notes before the hour is treated as booked.",
    time: "12 min read",
  },
  {
    href: "/blog-group-or-private-forex-question-dubai",
    icon: (
      <>
        <path d="M5 6h14M5 12h14M5 18h9" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
    cat: "Group or Private",
    title: "Group or Private Forex Classes: Write the Question First",
    desc: "One sentence that names the chart and the gap, before you choose a group class or a private hour in Dubai.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-news-day-private-hour-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    cat: "News Day",
    title: "A Private Forex Hour When a Major Release Falls on the Same Day",
    desc: "What the sitting still does when a central-bank or jobs print lands on the hour you already booked.",
    time: "13 min read",
  },
  {
    href: "/blog-forex-study-note-spouse-cfo-dubai",
    icon: (
      <>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M15 3v3h3M8 11h8M8 15h5" />
      </>
    ),
    cat: "Household",
    title: "A One-Page Forex Study Note for a Spouse or CFO in Dubai",
    desc: "What to hand someone who will not attend: the course fee, the learning balance, and what the hour will not decide.",
    time: "13 min read",
  },
  {
    href: "/blog-personal-capital-map-before-forex-dubai",
    icon: (
      <>
        <path d="M5 5h14v14H5z" />
        <path d="M8 9h8M8 12h8M8 15h5" />
      </>
    ),
    cat: "Personal Capital",
    title: "A Personal Capital Map Before You Study Forex in Dubai",
    desc: "Three lines before a private hour: living costs, capital an adviser already runs, and a learning sleeve you can lose.",
    time: "14 min read",
  },
  {
    href: "/blog-private-or-group-when-the-numbers-are-private-dubai",
    icon: (
      <>
        <circle cx="8" cy="9" r="2" />
        <path d="M4 17c.5-2 2-3 4-3s3.5 1 4 3" />
        <rect x="13" y="7" width="7" height="10" rx="1" />
      </>
    ),
    cat: "Private or Group",
    title: "Private 1:1 or a Group: When the Numbers Should Stay Out of the Room",
    desc: "Account size, an employer, and family capital belong in a private hour. A shared chart can stay in the group.",
    time: "13 min read",
  },
  {
    href: "/blog-forex-course-beginners-first-90-days-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16M8 14h8" />
      </>
    ),
    cat: "Beginners",
    title: "A Forex Course for Beginners in Dubai: What the First 90 Days Look Like",
    desc: "Three blocks of about thirty days: one pair, a demo, then a decision. Group or private, in Dubai or online.",
    time: "14 min read",
  },
  {
    href: "/blog-prepare-executive-market-briefing-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    cat: "Executive Briefing",
    title: "How to Prepare for an Executive Market Briefing in Dubai",
    desc: "One chart and two questions before the evening, and five questions to ask before a private mentor.",
    time: "13 min read",
  },
  {
    href: "/blog-after-private-forex-lesson-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </>
    ),
    cat: "Private Lesson",
    title: "The Fifteen Minutes After a Private Forex Lesson in Dubai",
    desc: "Four lines before you leave: the symbol, the one change, and the next time you can keep. So the following hour does not restart.",
    time: "12 min read",
  },
  {
    href: "/blog-private-forex-hour-two-decision-makers-dubai",
    icon: (
      <>
        <circle cx="8" cy="9" r="2.2" />
        <circle cx="16" cy="9" r="2.2" />
        <path d="M4 18c.6-2.2 2.2-3.4 4-3.4s3.4 1.2 4 3.4M12 18c.6-2.2 2.2-3.4 4-3.4s3.4 1.2 4 3.4" />
      </>
    ),
    cat: "Private Mentorship",
    title: "A Private Forex Hour for Two Decision-Makers in Dubai",
    desc: "Two principals, one symbol, both named before the time is held. A different booking from a one-to-one hour or a group of friends.",
    time: "12 min read",
  },
  {
    href: "/blog-return-private-forex-mentorship-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16M8 14h3M8 17h6" />
      </>
    ),
    cat: "Private Mentorship",
    title: "Returning to Private Forex Mentorship in Dubai After a Gap",
    desc: "The note to send when weeks have passed: one chart, two times you can keep, and no new syllabus to make up the month.",
    time: "12 min read",
  },
  {
    href: "/blog-one-symbol-private-forex-hour-dubai",
    icon: (
      <>
        <path d="M4 16l4-5 4 3 6-8" />
        <path d="M4 19h16" />
      </>
    ),
    cat: "Private Mentorship",
    title: "One Symbol for a Private Forex Hour When You Already Hold Capital",
    desc: "Currencies, gold, and a share can share a watchlist. The private hour still opens one chart. How to choose it the day before.",
    time: "12 min read",
  },
  {
    href: "/blog-trading-classes-dubai-formats-fees",
    icon: (
      <>
        <path d="M4 7h16M4 12h16M4 17h10" />
        <path d="M4 7h.01M4 12h.01M4 17h.01" />
      </>
    ),
    cat: "Formats and Fees",
    title: "Trading Classes in Dubai: How to Compare Formats and Fees Honestly",
    desc: "Private, group, weekend, and online seats, and the five lines a fee quote in AED should name. Training starts from AED 2,000.",
    time: "14 min read",
  },
  {
    href: "/blog-premium-forex-programme-dubai",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-2.8 7.6-7 9-4.2-1.4-7-4.5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
    cat: "Forex Courses",
    title: "What a Premium Forex Programme in Dubai Should Include",
    desc: "A named teacher, a written topic order, a live chart hour, and a fee in AED that is not the broker balance.",
    time: "15 min read",
  },
  {
    href: "/blog-forex-expats-uae-residency-banking",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5 19c.8-3 3-5 7-5s6.2 2 7 5" />
      </>
    ),
    cat: "Expats",
    title: "Forex Trading for Expats in the UAE: Residency, Banking, and Account Basics",
    desc: "Three questions that should not share one answer: the visa, the bank, and a forex learning account. Education, not legal or tax advice.",
    time: "14 min read",
  },
  {
    href: "/blog-forex-mentorship-vs-self-study-dubai",
    icon: (
      <>
        <path d="M5 6h14v4H5zM5 14h6v4H5zM13 14h6v4h-6z" />
      </>
    ),
    cat: "How to Study",
    title: "Forex Mentorship, Self-Study, and Online Courses in Dubai",
    desc: "Give each path one job: a definition you can reread, a live seat on Gulf Standard Time, or a private hour on your own chart.",
    time: "14 min read",
  },
  {
    href: "/blog-trading-journal-system-dubai",
    icon: (
      <>
        <path d="M7 3h8l4 4v14H7z" />
        <path d="M15 3v4h4M10 12h6M10 16h4" />
      </>
    ),
    cat: "Journal",
    title: "A Trading Journal System for Busy Professionals in Dubai",
    desc: "One file, five columns, a twelve-minute close, and a rule for a missing row. A session with no ticket is still a row.",
    time: "17 min read",
  },
  {
    href: "/blog-forex-tax-record-keeping-uae",
    icon: (
      <>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M9 11h6M9 15h6" />
      </>
    ),
    cat: "Record-Keeping",
    title: "Forex Tax and Record-Keeping Habits for UAE Traders",
    desc: "Broker statements in one folder, file names a later month can sort, and a twenty-minute monthly close. Education for an adviser. Not tax advice.",
    time: "18 min read",
  },
  {
    href: "/blog-forex-risk-framework-business-owners-dubai",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-2.8 7.6-7 9-4.2-1.4-7-4.5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
    cat: "Business Owners",
    title: "A Forex Risk Framework for Business Owners in Dubai",
    desc: "Four written lines before the platform opens: operating cash, a learning balance, and a weekly loss line a tight company week is not allowed to rewrite.",
    time: "14 min read",
  },
  {
    href: "/blog-executive-forex-study-schedule-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </>
    ),
    cat: "Executive Schedule",
    title: "How to Fit Forex Learning Around a Busy Executive Schedule in Dubai",
    desc: "A weekend one-to-one review while the market is shut, or a weekday evening hour after DIFC, Business Bay, the Marina, or Palm Jumeirah.",
    time: "14 min read",
  },
  {
    href: "/blog-currency-exposure-abu-dhabi-professionals",
    icon: (
      <>
        <path d="M4 16l4-5 4 3 6-8" />
        <path d="M4 19h16" />
      </>
    ),
    cat: "Abu Dhabi",
    title: "Currency Exposure Before a Forex Course: A Note for Abu Dhabi Professionals",
    desc: "The currencies a professional in Abu Dhabi may already live with, and why a trading account is a separate decision.",
    time: "12 min read",
  },
  {
    href: "/blog-private-forex-mentorship-hour-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Private Mentorship",
    title: "What a Private One-to-One Forex Mentorship Hour in Dubai Contains",
    desc: "The question you send the day before, the single chart, and the note you should be able to read the next morning.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-position-sizing-high-capital-uae",
    icon: (
      <>
        <path d="M4 19h16" />
        <path d="M7 16V9M12 16V5M17 16v-4" />
      </>
    ),
    cat: "High Capital",
    title: "Position Sizing for a High-Capital Forex Account in the UAE",
    desc: "Three dirham numbers before a lot size: money that stays off the platform, the learning slice, and the loss on one stop.",
    time: "13 min read",
  },
  {
    href: "/blog-forex-broker-due-diligence-uae",
    icon: (
      <>
        <path d="M5 7h14M5 12h14M5 17h9" />
        <path d="M4 7h.01M4 12h.01M4 17h.01" />
      </>
    ),
    cat: "Broker Checklist",
    title: "A Forex Broker Checklist for Residents of the UAE",
    desc: "The legal name, the register you open yourself, the MT5 specification, and how a withdrawal is requested.",
    time: "14 min read",
  },
  {
    href: "/blog-forex-performance-review-dubai",
    icon: (
      <>
        <path d="M8 4h8a2 2 0 012 2v14H6V6a2 2 0 012-2z" />
        <path d="M9 9h6M9 13h6M9 17h3" />
      </>
    ),
    cat: "Professionals",
    title: "A Weekly Forex Performance Review for Busy Professionals in Dubai",
    desc: "Twenty-five minutes with the rows you already wrote: four counts, one sentence for next week, and a pause you decide in advance.",
    time: "14 min read",
  },
  {
    href: "/blog-evaluate-forex-mentor-teaching-uae",
    icon: (
      <>
        <path d="M5 7h14M5 12h14M5 17h9" />
        <path d="M4 7h.01M4 12h.01M4 17h.01" />
      </>
    ),
    cat: "Checklist",
    title: "How to Evaluate a Forex Mentor's Teaching Process in the UAE",
    desc: "What you can verify before you travel, what a useful demo contains, and what the second hour should change.",
    time: "15 min read",
  },
  {
    href: "/blog-private-one-to-one-forex-training-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Private Training",
    title: "Private One-to-One Forex Training in Dubai for a Fortnight You Can Keep",
    desc: "What to do in the thirteen days between private hours when a weekly class will not survive the diary.",
    time: "12 min read",
  },
  {
    href: "/blog-premium-executive-forex-mentorship-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Executive Mentorship",
    title: "Premium Executive Forex Mentorship in Dubai: A Brief Before You Pay",
    desc: "A one-page brief that keeps wealth, and any adviser, apart from the chart a mentor is asked to read.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-education-senior-executives-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Senior Executives",
    title: "Forex Education for Senior Executives in Dubai",
    desc: "A weekly capital routine: which dirhams may be used, which hour is kept, and what the review writes down.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-training-family-office-abu-dhabi",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Abu Dhabi",
    title: "Forex Training for Family Offices and Investors in Abu Dhabi",
    desc: "How to separate money set aside to learn from capital that already has a job, then book a private hour from the capital.",
    time: "12 min read",
  },
  {
    href: "/blog-forex-classes-palm-emirates-hills-business-bay",
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    cat: "Dubai Neighbourhoods",
    title: "Forex Classes for Palm Jumeirah, Emirates Hills and Business Bay",
    desc: "When the drive is the part that fails, and how to choose an in-person hour or a live online class.",
    time: "11 min read",
  },
  {
    href: "/blog-forex-mentorship-difc-professionals",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "DIFC",
    title: "Forex Mentorship for DIFC Professionals in Dubai",
    desc: "What a private hour covers when you already work in finance, and what stays at the desk.",
    time: "11 min read",
  },
  {
    href: "/blog-forex-coaching-entrepreneurs-flexible-week",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Founders",
    title: "Private Forex Coaching for UAE Entrepreneurs With an Irregular Week",
    desc: "How to keep a private hour when the week will not repeat, from Palm Jumeirah, Emirates Hills, or Business Bay.",
    time: "11 min read",
  },
  {
    href: "/blog-forex-trading-business-owners-uae",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Founders",
    title: "Forex Trading Education for Business Owners in the UAE",
    desc: "Which dirhams are allowed to learn with, and a short week that can sit beside a running company.",
    time: "11 min read",
  },
  {
    href: "/blog-private-forex-mentorship-abu-dhabi",
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    cat: "Abu Dhabi",
    title: "Private Forex Mentorship in Abu Dhabi for Professionals",
    desc: "How to book a private hour from the capital around a working week, online or on a visit to Dubai.",
    time: "10 min read",
  },
  {
    href: "/blog-forex-training-doctors-engineers-bankers-uae",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Careers",
    title: "Forex Training for Doctors, Engineers and Bankers in the UAE",
    desc: "How a rota, a site week, or a DIFC day changes the hour you can keep, and what to write down before you fund an account.",
    time: "14 min read",
  },
  {
    href: "/blog-executive-forex-coaching-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Executive Coaching",
    title: "Executive Forex Coaching in Dubai for Business Owners",
    desc: "How to book a private hour around a company calendar, and what to send before the seat is held.",
    time: "10 min read",
  },
  {
    href: "/blog-forex-portfolio-diversification-uae",
    icon: (
      <>
        <path d="M4 16l4-5 4 3 6-8" />
        <path d="M4 19h16" />
      </>
    ),
    cat: "Investors",
    title: "Forex Trading for Portfolio Diversification: A Note for UAE Investors",
    desc: "What a currency market is, and is not, when you already hold capital in the UAE.",
    time: "10 min read",
  },
  {
    href: "/blog-stock-trading-classes-near-me-dubai",
    icon: (
      <>
        <path d="M4 18V6M4 18h16" />
        <path d="M8 18V12M12 18V8M16 18v-5" />
      </>
    ),
    cat: "Stock Trading Classes",
    title: "Stock Trading Classes Near Me in Dubai",
    desc: "What a near-me search mixes together, and what a live class on a share, an index, or gold actually is.",
    time: "9 min read",
  },
  {
    href: "/blog-choose-forex-mentor-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Choosing a Mentor",
    title: "How to Choose a Forex Mentor in Dubai",
    desc: "Questions to ask about the teacher, the hour, and the syllabus before you book a private lesson or a group class.",
    time: "9 min read",
  },
  {
    href: "/blog-personal-finance-classes-near-me-dubai",
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    cat: "Classes Near Me",
    title: "Personal Finance Classes Near Me in Dubai: Budget Class or Market Class?",
    desc: "A budgeting search and a chart search show up together. Here is how to tell the rooms apart before you travel.",
    time: "9 min read",
  },
  {
    href: "/blog-private-and-group-forex-classes-dubai",
    icon: (
      <>
        <circle cx="8" cy="9" r="2" />
        <circle cx="16" cy="9" r="2" />
        <path d="M4 18c.7-2.4 2.2-3.5 4-3.5s3.3 1.1 4 3.5" />
        <path d="M12 18c.7-2.4 2.2-3.5 4-3.5s3.3 1.1 4 3.5" />
      </>
    ),
    cat: "Private and Group",
    title: "Private One-to-One and Group Forex Classes in Dubai: How to Use Both",
    desc: "What the group hour is for, what the private hour is for, and how to book both in the same month.",
    time: "9 min read",
  },
  {
    href: "/blog-forex-chart-timeframes-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 15V9M12 15V7M16 15v-3" />
      </>
    ),
    cat: "Chart Reading",
    title: "Which Forex Chart Timeframe to Open Before a Class in Dubai",
    desc: "One button on MetaTrader 5, a sentence about what survived on the slower chart, and what to send when you book.",
    time: "9 min read",
  },
  {
    href: "/blog-mt5-order-ticket-dubai",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M8 12h5M8 15h6" />
      </>
    ),
    cat: "MT5",
    title: "How to Read the MetaTrader 5 Order Ticket Before a Class in Dubai",
    desc: "Symbol, volume, stop loss, take profit, and the order type, so the live hour starts on the level rather than the window.",
    time: "12 min read",
  },
  {
    href: "/blog-first-private-forex-lesson-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Private Lessons",
    title: "Your First Private Forex Lesson in Dubai: What to Bring and Ask",
    desc: "One chart, one sentence, and the questions that belong in the first one-to-one hour.",
    time: "9 min read",
  },
  {
    href: "/blog-evening-group-forex-classes-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    cat: "Group Classes",
    title: "Evening Group Forex Classes in Dubai on Gulf Standard Time",
    desc: "How a shared hour after work sits on UAE time, next to the London and New York overlap.",
    time: "9 min read",
  },
  {
    href: "/blog-live-forex-trading-session-dubai",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M10 9.5v5l5-2.5-5-2.5z" />
      </>
    ),
    cat: "Live Sessions",
    title: "What a Live Forex Trading Session in Dubai Includes",
    desc: "One chart, a mark you made earlier, a practice order, and the note you keep for the next class.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-classes-ajman-ras-al-khaimah",
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    cat: "Northern Emirates",
    title: "Forex Classes in Ajman and the Northern Emirates",
    desc: "Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain: online on Gulf Standard Time, or a visit to Dubai.",
    time: "9 min read",
  },
  {
    href: "/blog-how-to-start-forex-trading-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    cat: "Getting Started",
    title: "How to Start Forex Trading in Dubai",
    desc: "A first-month plan: what to study, when to book a group class or a private lesson, and what to send.",
    time: "8 min read",
  },
  {
    href: "/blog-stock-market-course-dubai-first-weeks",
    icon: (
      <>
        <path d="M4 18V6M4 18h16" />
        <path d="M8 18V12M12 18V8M16 18v-6" />
      </>
    ),
    cat: "Stocks",
    title: "What the First Weeks of a Stock Market Course in Dubai Should Cover",
    desc: "A share, an index, and gold are different charts. Here is the first-week drill before you enquire.",
    time: "8 min read",
  },
  {
    href: "/blog-investing-classes-near-me-dubai",
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    cat: "Investing Classes",
    title: "Investing Classes Near Me in Dubai",
    desc: "A live class in Dubai on forex, a share, or gold. Private or group, in the room or online. Free demo before you travel. From AED 2,000.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-leverage-margin-mt5-uae",
    icon: (
      <>
        <path d="M4 18V6M4 18h16" />
        <path d="M8 18V11M12 18V8M16 18v-4" />
      </>
    ),
    cat: "MT5",
    title: "Forex Leverage and Margin on MT5 for Traders in the UAE",
    desc: "How to read the margin line in MetaTrader 5, and what a leverage setting changes before a class in Dubai.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-spreads-swaps-pip-value-uae",
    icon: (
      <>
        <path d="M4 8h16M4 12h10M4 16h13" />
        <path d="M16 14l3 2-3 2" />
      </>
    ),
    cat: "Trade Costs",
    title: "Forex Spreads, Swaps, and Pip Value for Traders in the UAE",
    desc: "How to read the spread on MT5, what a pip is worth in dirhams, and where the overnight swap is listed.",
    time: "9 min read",
  },
  {
    href: "/blog-prepare-group-forex-class-dubai",
    icon: (
      <>
        <circle cx="8" cy="9" r="2" />
        <circle cx="16" cy="9" r="2" />
        <path d="M4 18c.7-2.4 2.2-3.5 4-3.5s3.3 1.1 4 3.5" />
        <path d="M12 18c.7-2.4 2.2-3.5 4-3.5s3.3 1.1 4 3.5" />
      </>
    ),
    cat: "Group Classes",
    title: "How to Prepare for a Group Forex Class in Dubai",
    desc: "The topic, the question, and the chart to have ready so a shared hour stays on the cohort.",
    time: "8 min read",
  },
  {
    href: "/blog-gold-xauusd-course-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v8M9.5 10.5h4a1.8 1.8 0 010 3.6H10" />
      </>
    ),
    cat: "Gold",
    title: "Gold (XAUUSD) Trading Course in Dubai: What the Class Teaches",
    desc: "How a Dubai forex class marks XAUUSD, and why gold is not a separate syllabus from the two tracks.",
    time: "9 min read",
  },
  {
    href: "/blog-group-forex-classes-friends-dubai",
    icon: (
      <>
        <circle cx="8" cy="9" r="2" />
        <circle cx="16" cy="9" r="2" />
        <path d="M4.5 18c.6-2.2 2-3.2 3.5-3.2s2.9 1 3.5 3.2" />
        <path d="M12.5 18c.6-2.2 2-3.2 3.5-3.2s2.9 1 3.5 3.2" />
      </>
    ),
    cat: "Group Classes",
    title: "Group Forex Classes in Dubai for Friends and Colleagues",
    desc: "What to agree before colleagues enquire together, and how a shared cohort differs from a private hour.",
    time: "8 min read",
  },
  {
    href: "/blog-currency-pairs-uae",
    icon: (
      <>
        <path d="M7 8h10M7 16h10" />
        <path d="M14 5l3 3-3 3M10 13l-3 3 3 3" />
      </>
    ),
    cat: "Forex Basics",
    title: "Currency Pairs for Forex Learners in Dubai and the UAE",
    desc: "How a quote is built, which majors to open first, and why the dirham's dollar peg makes USD pairs familiar.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-economic-calendar-dubai",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </>
    ),
    cat: "Market Calendar",
    title: "How to Read a Forex Economic Calendar in Dubai",
    desc: "How to turn a data release into Gulf Standard Time, and what a Dubai class expects you to notice.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-classes-near-me-dubai",
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    cat: "Trading Classes",
    title: "Forex Classes Near Me in Dubai: What to Check Before You Visit",
    desc: "What a map search can decide, and the questions to ask before you book a group class or a private lesson.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-education-uae",
    icon: (
      <>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
      </>
    ),
    cat: "Forex Education",
    title: "Forex Education in the UAE: What to Study Before You Book a Class",
    desc: "The study order that makes a trading class in Dubai useful, and when it is time to enrol.",
    time: "8 min read",
  },
  {
    href: "/blog-personal-forex-coaching-uae",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Coaching",
    title: "Personal Forex Coaching in the UAE: What a Coaching Plan Looks Like",
    desc: "The one-page plan a private coaching hour is built around, and how it differs from a group syllabus.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-trading-plan-uae",
    icon: (
      <>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M9 11h6M9 15h4" />
      </>
    ),
    cat: "Trading Plan",
    title: "How to Write a Forex Trading Plan and Journal in the UAE",
    desc: "Rules to write before the session, and the notes to write after, on Gulf Standard Time.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-classes-working-professionals-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    cat: "Working Professionals",
    title: "Forex Classes for Working Professionals in Dubai",
    desc: "How to fit an evening or flexible class around a job in Dubai, on Gulf Standard Time.",
    time: "8 min read",
  },
  {
    href: "/blog-demo-vs-live-mt5-uae",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M8 12h8M12 9v6" />
      </>
    ),
    cat: "Practice",
    title: "Demo vs Live: Practising on MT5 before You Trade in the UAE",
    desc: "What a MetaTrader 5 demo account teaches, what it hides, and when a live account is the next step.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-trading-courses-dubai",
    icon: (
      <>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M15 3v3h3M8 11h8M8 15h6" />
      </>
    ),
    cat: "Courses",
    title: "How to Read a Forex Course Syllabus in Dubai",
    desc: "Topic order, the live hour, and what a fee quote in AED should list before you enrol.",
    time: "8 min read",
  },
  {
    href: "/blog-one-to-one-forex-classes-dubai",
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c.8-2.6 2.8-4 6-4s5.2 1.4 6 4" />
      </>
    ),
    cat: "Private Lessons",
    title: "How to Prepare for One-to-One Forex Classes in Dubai",
    desc: "The chart, the question, and the platform to have ready before a private hour.",
    time: "7 min read",
  },
  {
    href: "/blog-forex-market-hours-dubai",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    cat: "Market Hours",
    title: "Forex Market Hours in Dubai: London and New York in UAE Time",
    desc: "Gulf Standard Time for the London and New York sessions, and why the clock shifts twice a year.",
    time: "7 min read",
  },
  {
    href: "/blog-support-and-resistance-forex",
    icon: (
      <>
        <path d="M4 7h16M4 17h16" />
        <path d="M7 17V10m5 7V7m5 10v-5" />
      </>
    ),
    cat: "Chart Reading",
    title: "Support and Resistance in Forex: A Beginner's Guide for Dubai",
    desc: "How to mark the areas where price has stalled, and how a Dubai class uses them.",
    time: "8 min read",
  },
  {
    href: "/blog-private-vs-group-forex-classes-dubai",
    icon: (
      <>
        <circle cx="8" cy="8" r="2" />
        <circle cx="16" cy="8" r="2" />
        <path d="M4.5 18c.6-2.4 2.1-3.5 3.5-3.5S11 15.6 11.5 18" />
        <path d="M12.5 18c.6-2.4 2.1-3.5 3.5-3.5s3 1.1 3.5 3.5" />
      </>
    ),
    cat: "Class Format",
    title: "Private vs Group Forex Classes in Dubai",
    desc: "Who a one-to-one lesson suits, and who should start in the group cohort.",
    time: "6 min read",
  },
  {
    href: "/blog-start-forex-trading-uae-mt5",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M7 15l3-4 2.5 2.5L16 9" />
      </>
    ),
    cat: "Getting Started",
    title: "How to Start Forex Trading in the UAE with MT5",
    desc: "What to learn first, then how to install MetaTrader 5 and open an account.",
    time: "6 min read",
  },
  {
    href: "/blog-choose-forex-academy-uae",
    icon: <path d="M12 3l2.2 4.6L19 8.2l-3.5 3.4.8 4.9L12 14.8 7.7 16.5l.8-4.9L5 8.2l4.8-.6L12 3z" />,
    cat: "Choosing a School",
    title: "How to Choose a Forex Training Academy in the UAE",
    desc: "The checks that matter before you pay any forex academy, including this one.",
    time: "8 min read",
  },
  {
    href: "/blog-forex-course-dubai-beginners",
    icon: <path d="M4 19V5m0 14h16M8 15V9m4 6V7m4 8v-4" />,
    cat: "Beginners",
    title: "Forex Course in Dubai for Beginners: What to Expect",
    desc: "The Basic to Intermediate group class in Dubai, topic by topic.",
    time: "8 min read",
  },
  {
    href: "/blog-candlestick-patterns",
    icon: <path d="M6 4v4M6 8h0v8M6 16v4M12 2v3M12 5h0v11M12 16v6M18 6v2M18 8h0v9M18 17v3" />,
    cat: "Chart Reading",
    title: "How to Read Candlestick Patterns: A Beginner's Guide for Dubai",
    desc: "What each candle tells you, and the patterns worth actually learning first.",
    time: "8 min read",
  },
  {
    href: "/blog-market-structure",
    icon: <path d="M3 17l5-6 4 3 8-10" />,
    cat: "Market Structure",
    title: "What Is Market Structure in Forex? A Guide for UAE Traders",
    desc: "Swing highs, swing lows, and how to tell a trend from a range.",
    time: "7 min read",
  },
  {
    href: "/blog-risk-management",
    icon: <path d="M12 2l8 4v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-4z" />,
    cat: "Risk Management",
    title: "Forex Risk Management in the UAE: How Much to Risk Per Trade",
    desc: "Position sizing in AED, stop-losses, and why this matters more than entries.",
    time: "6 min read",
  },
  {
    href: "/blog-common-mistakes",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5M12 16h.01" />
      </>
    ),
    cat: "Beginner Mistakes",
    title: "7 Common Mistakes Beginner Forex Traders Make in the UAE",
    desc: "The patterns that quietly drain new trading accounts.",
    time: "7 min read",
  },
  {
    href: "/blog-smart-money-concepts",
    icon: (
      <>
        <path d="M4 18l5-6 4 3 7-9" />
        <path d="M20 6h-4v4" />
      </>
    ),
    cat: "Strategy",
    title: "Smart Money Concepts for Beginners in Dubai: One Markup Drill",
    desc: "Mark one swing on Gulf Standard Time, then see where the live class sits.",
    time: "10 min read",
  },
];

const blogListingSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${absoluteUrl("/blog")}#blog`,
  url: absoluteUrl("/blog"),
  name: "Forex articles for Dubai and the UAE",
  description:
    "Forex articles from Equity Fin Academy in Dubai: class formats, MetaTrader 5 practice, session times, and chart reading.",
  inLanguage: "en-AE",
  publisher: { "@id": "https://www.equityfinacademy.com/#organization" },
};

const blogFaq = [
  {
    q: "I want to send a chart before a private hour. Which note is that?",
    text: "What to crop before you send a forex chart to a mentor in Dubai is the image: leave the symbol, the timeframe, and the mark, and take off the balance, the login, and the account number. If the crop is not clean, send the sentence instead. The results file is a different note, for four counts you already have.",
  },
  {
    q: "My Dubai week mostly repeats, but one evening dies. Which note is that?",
    text: "A primary hour and a fallback for forex study is the pair: one taught hour, and one spare review used when you cancel before the cutoff. A week in which no two weeks match is the irregular-week note. A week away from Dubai is the travel note. This page does not move money between a portfolio and a learning account.",
  },
  {
    q: "The hour is tomorrow and I still do not know which side of Dubai I will be on. Which note is that?",
    text: "How to confirm a private forex hour the day before is the four-line note once the hour is already agreed: place, symbol, question, and the time. Write online if you still cannot say whether you will be in DIFC, Downtown Dubai, Business Bay, Dubai Marina, or on Palm Jumeirah. The fortnight list and the executive schedule are for choosing the hour, not for settling tomorrow.",
  },
  {
    q: "I have had one private hour. How do I decide whether to stay private or join the group?",
    text: "A week after your first private forex hour is the decision: another private hour when the next question is personal, the group when the question is a shared chart and you can keep the cohort time, or neither when the diary did not hold. It is not the fifteen-minute note you write on the day.",
  },
  {
    q: "I have one personal transfer and I want a forex course. Which note is that?",
    text: "A forex course for Dubai business owners with a lump sum to allocate is the four-line split of one sum that has already arrived: what is promised, a course fee you leave blank until it is quoted, and a learning balance that can be zero. The personal capital map is the wider three-line page. Company cash stays in the company.",
  },
  {
    q: "I work in Abu Dhabi or DIFC and I want a mentor to look at my own results. Which note is that?",
    text: "A one-to-one forex mentor for professionals reviewing their own results is the file: one symbol, a date range, four counts, and one question. The weekly performance review is the meeting you hold alone. Do not send a client book, an employer book, or a broker password.",
  },
  {
    q: "I live in Dubai Marina or Jumeirah Lakes Towers. Which note is that?",
    text: "Private forex training for Dubai Marina and Jumeirah Lakes Towers is the commute: online from the apartment, or an in-person hour on a day you can reach the classroom in Dubai. Palm Jumeirah, Emirates Hills, and Business Bay have their own note. There is no Marina campus.",
  },
  {
    q: "I will be out of Dubai for a week and I still want the private hour. Which note is that?",
    text: "A private forex routine for a week spent away from Dubai is the file you carry and the message that moves one hour online, or names the week as blank. Pausing personal forex coaching is the note when the next few weeks have no hour you will sit.",
  },
  {
    q: "I want to close the year on my practice chart. Which note is that?",
    text: "A December close for a private forex practice in Dubai is four lines: the symbol you kept, the weeks you opened it, the weeks you left blank, and the question still open. It is not the weekly performance review, and it is not the statement folder.",
  },
  {
    q: "I need to stop classes for a few weeks. Which note is that?",
    text: "How to pause personal forex coaching in the UAE is the note you send before the gap starts. Returning to private forex mentorship is the note you send when the hours have already been missed.",
  },
  {
    q: "What do I write in the fifteen minutes after a private lesson?",
    text: "Four lines: the time in Gulf Standard Time, the symbol, the one change on the chart, and the question for the next sitting with two times you can keep. That note is The Fifteen Minutes After a Private Forex Lesson in Dubai. It can become one row in the journal. It is not a second system.",
  },
  {
    q: "Two of us want the same private hour. Which note is that?",
    text: "A private one-to-one hour is one student. If two people who already decide together need the same chart, read A Private Forex Hour for Two Decision-Makers in Dubai and name both people in the first message. A group class for friends is a different booking.",
  },
  {
    q: "Which note is the journal, and which note is the statement folder?",
    text: "The trading plan page is the rules and the row. A trading journal system for busy professionals in Dubai is where that row lives so a short evening can finish it. The weekly performance review is the meeting with those rows. Forex record-keeping for UAE traders is a different folder: broker statements you could hand an adviser. That page is education. It is not tax advice.",
  },
  {
    q: "I can fund a large account. Which note is the lot size?",
    text: "Position sizing for a high-capital forex account in the UAE is the note. It asks for a learning slice, a dirham loss, and a stop distance before anyone talks about a lot. The beginner arithmetic on a smaller illustration stays in the risk management note. Forex beside a portfolio is the wider question of money that already has a job.",
  },
  {
    q: "Which note is the broker checklist?",
    text: "A forex broker checklist for residents of the UAE is the page. It asks for the legal name, the register you opened yourself, the symbol specification, and the withdrawal path. The academy does not open the account and does not take the password. Practical sessions use StarTrader on MetaTrader 5, and that name goes through the same checks.",
  },
  {
    q: "Where should a beginner in Dubai start on this blog?",
    text: "Start with how a currency pair is quoted, then candlesticks, then market structure. The card list on this page is in that spirit: costs and class prep first, chart reading further down. The live version of the same order is the Basic to Intermediate track on the courses page.",
  },
  {
    q: "Are these articles the forex course?",
    text: "These are class notes you can read before you enrol. The course is a live group class or a private lesson in Dubai, UAE, or online across the UAE. The topic lists are on the courses page. Fees are quoted in AED when you enquire.",
  },
  {
    q: "I searched for investing classes near me. Which note is that?",
    text: "Use Investing Classes Near Me in Dubai. It sorts a map result into forex, stocks, and gold. The forex visit checklist is Forex Classes Near Me in Dubai. A search for personal finance classes near me is a third note, because that search is usually a budget class rather than a chart class.",
  },
  {
    q: "I can keep one private hour a fortnight. Which note is that?",
    text: "Private one-to-one forex training in Dubai for a fortnight you can keep is the card for the days between sittings. Forex training for doctors, engineers and bankers is the note when a rota, a site week, or a banking day is what moves the hour. The MT5 order ticket is the window to read before either sitting.",
  },
  {
    q: "I already hold capital and I want executive mentorship. Which note is that?",
    text: "Premium executive forex mentorship in Dubai is the one-page brief: what stays with you or an adviser, and what the mentor may look at. Forex beside a portfolio is the wider question of whether a currency market belongs next to capital you already hold. Forex education for senior executives is the weekly routine once that boundary is written.",
  },
  {
    q: "I work in DIFC, or my week as a founder will not repeat. Which note is that?",
    text: "Forex mentorship for DIFC professionals is the private hour when finance is already the job. Private forex coaching for an irregular week is for founders who cannot promise the same evening, including study from Palm Jumeirah, Emirates Hills, or Business Bay. A rota for a doctor, engineer, or banker is a separate note. Home on the Palm or in Emirates Hills, or a desk in Business Bay, has its own commute note.",
  },
  {
    q: "I manage my own capital in Abu Dhabi. Which note is that?",
    text: "Forex training for family offices and investors in Abu Dhabi is the note about separating money set aside to learn from capital that already has a job. Private forex mentorship in Abu Dhabi is the booking around a professional week. Forex beside a portfolio is the general question of whether a currency market belongs next to capital you already hold. An investor in Dubai who decides a personal sleeve alone, with no office staff, should read forex mentorship for self-directed investors.",
  },
];

const blogListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Forex articles for Dubai and the UAE",
  numberOfItems: posts.length,
  itemListElement: posts.map((post, index) => absoluteListItem(index + 1, post.title, post.href)),
};

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: blogTitle, description: blogDescription, path: "/blog" })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JsonLd data={blogListingSchema} />
      <JsonLd data={blogListSchema} />
      <JsonLd data={faqPageSchema(blogFaq)} />
      <Header active="blog" />

      <main>
        <section className="tight bg-glow" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <span className="current">Blog</span>
            </nav>
            <span className="eyebrow">FOREX EDUCATION BLOG</span>
            <h1 className="hero-display" style={{ fontSize: "clamp(1.8rem,5vw,3rem)", maxWidth: "20ch" }}>
              Forex class notes for Dubai and the UAE.
            </h1>
            <p style={{ maxWidth: "66ch", marginTop: 18 }}>
              This page is the catalogue. Each article below is one question, written so you can read it before a live class in Dubai, UAE, or online across the UAE. A professional choosing between a stock market course in Dubai and multi-asset private mentorship can read <Link href="/blog-stock-market-courses-dubai-equities-or-forex-mentorship">stock market courses in Dubai: equities class or forex mentorship</Link>. A timed script for a private mentor demo is <Link href="/blog-best-forex-mentor-dubai-demo-script">a 20-minute demo script before you choose a private forex mentor in Dubai</Link>. Before the notes, <Link href="/blog-best-forex-mentor-dubai-gopi-chandran-mentorship-guide">a mentorship guide to the best forex mentor in Dubai</Link> is how UAE professionals evaluate Gopi Chandran and a private hour. <Link href="/blog-executive-forex-course-dubai-2027-guide">a 2027 guide to a forex course in Dubai</Link> is how executives choose private training or a small group. <Link href="/blog-best-forex-training-academy-uae-executive-guide">a 2026–2027 executive guide to the best forex training academy in the UAE</Link> compares a structured live academy with a recorded-only course. <Link href="/blog-private-forex-classes-dubai-busy-business-owners">Private forex classes in Dubai for busy business owners</Link> is how a one-to-one hour fits a company week. <Link href="/blog-best-forex-academy-dubai-executive-checklist">an executive checklist for the best forex academy in Dubai</Link> is how a full working week compares private 1:1 mentor access with a large-group classroom. <Link href="/blog-forex-course-fees-dubai-private-vs-group">forex course fees in Dubai: private 1:1 vs group</Link> is the 2026–2027 fee guide. <Link href="/best-forex-academy-dubai">how to choose the best forex trading academy in Dubai</Link> is the checklist for the school. <Link href="/blog-best-forex-trading-course-abu-dhabi">How to judge the best forex trading course in Abu Dhabi</Link> is the note for executives and investors in the capital. <Link href="/blog-best-forex-institute-dubai">Questions to ask a forex institute in Dubai</Link> is what to ask before you enrol. The two tracks are on <Link href="/courses">forex courses</Link>. The school pages are the{" "}
              <Link href="/forex-training-academy-dubai">forex training academy Dubai</Link> and the{" "}
              <Link href="/forex-training-academy-uae">forex training academy UAE</Link>. When the reading is done, the message goes to <Link href="/contact">contact</Link>.
            </p>
          </div>
        </section>

        <section>
          <div className="container prose-block">
            <h2>Open these before you enquire</h2>
            <p>
              <Link href="/blog-best-forex-academy-dubai-executive-checklist">Best forex academy in Dubai: an executive checklist for UAE professionals</Link> is how a full working week compares private 1:1 mentor access with a generic large-group classroom. <Link href="/blog-forex-course-fees-dubai-private-vs-group">Forex course fees in Dubai (2026–2027): private 1:1 vs group classes</Link> is the transparent fee guide: what each room includes, training from AED 2,000, and a free live demo. <Link href="/blog-best-forex-academy-dubai-verification-checklist">How to vet the best forex academy in Dubai before you enrol</Link> is the due-diligence checklist: a free demo, mentor access, live MT5, private 1:1 or a small group, and fees from AED 2,000. <Link href="/blog-executive-private-forex-mentorship-dubai-uae">Executive private 1:1 forex mentorship in Dubai and the UAE</Link> is flexible coaching for business owners and investors. <Link href="/blog-private-one-to-one-forex-training-difc-dubai">Private one-to-one forex training in Dubai for DIFC and business leaders</Link> is the booking when the week already lives in DIFC, Business Bay, Downtown Dubai, Dubai Marina, Palm Jumeirah, or Abu Dhabi. <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">From your free demo class to confident live trading</Link> is the walkthrough of the demo, the two seats, the timetable, and the fee from AED 2,000. <Link href="/blog-best-forex-mentor-dubai-executives">How to choose a forex mentor in Dubai for executives</Link> is the test of a live teacher, a free demo, and a week you can keep. <Link href="/blog-best-forex-training-academy-uae-investors">A practical guide to a forex training academy in the UAE</Link> compares a private hour with a small group for investors who already manage their own capital. <Link href="/blog-choose-forex-mentor-gold-xauusd-dubai">How to choose a forex mentor in Dubai for gold (XAUUSD)</Link> is the test when the chart is already gold. <Link href="/blog-q1-2027-forex-learning-roadmap-dubai-executives">A Q1 2027 forex learning roadmap for Dubai executives</Link> is January to March, not a weekly diary. <Link href="/blog-trading-journal-system-dubai">A trading journal system for busy professionals</Link> is the file those hours write into: one place, five columns, and a worked week you can copy. <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link> is the agenda after you sit down. <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">Private or group, when the numbers stay private</Link> is the room when a balance cannot be said aloud. <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link> is the list before a trading account.
            </p>
            <p>
              <Link href="/blog-compare-one-to-one-forex-mentors-dubai">How to compare one-to-one forex mentors on a first call</Link> is the sheet you fill twice before a demo. <Link href="/blog-evaluate-private-forex-mentor-dubai">How to evaluate a private forex mentor in Dubai</Link> is the questions for one person, and what the first session should include. <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link> is the agenda after you sit down. <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">Private or group, when the numbers stay private</Link> is the room when a balance cannot be said aloud. <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link> is the list before a trading account. <Link href="/blog-executive-forex-coaching-business-bay-downtown-dubai">Executive forex coaching for business owners in Business Bay and Downtown Dubai</Link> is the hour when the company already sits in one of those two districts. The mentor profile is <Link href="/gopi-chandran">Gopi Chandran, forex mentor in Dubai</Link>. The school checklist is <Link href="/best-forex-academy-dubai">how to choose a forex academy in Dubai</Link>.
            </p>
            <p>
              <Link href="/blog-private-forex-hour-room-difc-marina-palm">How to set the room for a private forex hour</Link> is what to close when the day crosses DIFC, Downtown Dubai, Business Bay, the Marina, and Palm Jumeirah. <Link href="/blog-risk-budget-forex-wealth-growth-dubai">A risk budget before forex sits beside wealth</Link> is five lines to write when the words you used were wealth growth. <Link href="/blog-crop-forex-chart-before-mentor-dubai">What to crop before you send a forex chart</Link> is the image for a private hour: the mark stays, and the balance and the login stay off. <Link href="/blog-primary-and-fallback-forex-hour-dubai">A primary hour and a fallback</Link> is the pair for a Dubai work week that mostly repeats, so one cancelled evening does not erase the month. <Link href="/blog-confirm-private-forex-hour-day-before-dubai">How to confirm a private forex hour the day before</Link> is the note once the hour is agreed and you still do not know which side of Dubai will release you. <Link href="/blog-week-after-first-private-forex-hour-dubai">A week after your first private forex hour</Link> is the choice between another private hour and the group. <Link href="/blog-forex-course-lump-sum-business-owners-dubai">A forex course for a Dubai business owner with a lump sum to allocate</Link> is the four-line split of one transfer before you enquire. <Link href="/blog-one-to-one-forex-mentor-review-results-abu-dhabi-difc">A one-to-one mentor reviewing your own results</Link> is the file for Abu Dhabi and DIFC professionals who already have a history. <Link href="/blog-compare-one-to-one-forex-mentors-dubai">How to compare one-to-one forex mentors on a first call</Link> is the sheet you fill twice before a demo is booked. <Link href="/blog-forex-course-stocks-property-investors-dubai">A forex course for investors who already hold stocks and property</Link> is the path once you have decided to study, with the flat kept out of the learning amount. <Link href="/blog-private-forex-training-dubai-marina-jlt">Private forex training for Dubai Marina and Jumeirah Lakes Towers</Link> is the commute, online from the apartment or in the classroom on a day you can reach. <Link href="/blog-private-forex-routine-travel-week-dubai">A private forex routine for a week away from Dubai</Link> is the file you carry, and the message that moves one hour or names a blank. <Link href="/blog-december-close-private-forex-practice-dubai">A December close for a private forex practice</Link> is four lines before a year-end private hour. <Link href="/blog-pause-personal-forex-coaching-uae">How to pause personal forex coaching</Link> is the note you send before a planned gap, if that hour should not be booked yet. <Link href="/blog-forex-mentorship-self-directed-investors-dubai">Forex mentorship for self-directed investors in Dubai</Link> is the private hour when you already decide the sleeve and no second principal has to agree. <Link href="/blog-vip-one-to-one-forex-programme-dubai">A VIP one-to-one hour for a busy month</Link> is one sitting on the same two tracks, with the other weeks left as a review or a blank. <Link href="/blog-forex-news-day-private-hour-dubai">A private forex hour on a news day</Link> is what the sitting does when a release falls on the same date. <Link href="/blog-forex-study-note-spouse-cfo-dubai">A forex study note for a spouse or CFO</Link> is the page you can hand someone who will not attend. <Link href="/blog-after-private-forex-lesson-dubai">The fifteen minutes after a private forex lesson</Link> is what you write before the next meeting takes the detail. <Link href="/blog-private-forex-hour-two-decision-makers-dubai">A private forex hour for two decision-makers</Link> is the message to send when two principals will both attend. <Link href="/blog-return-private-forex-mentorship-dubai">Returning to private forex mentorship after a gap</Link> is the note to send when the private hour has been quiet for weeks. <Link href="/blog-personal-capital-map-before-forex-dubai">A personal capital map before forex study</Link> is the three lines to write before that hour looks at a chart. <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">Private one-to-one or a group, when the numbers stay private</Link> is the room to book when a balance cannot be said aloud. <Link href="/blog-premium-forex-programme-dubai">What a premium forex programme should include</Link> is the checklist before you pay for the month. <Link href="/blog-one-symbol-private-forex-hour-dubai">One symbol for a private forex hour</Link> is how an investor who already watches several markets chooses the chart that hour will open.
            </p>
            <p>
              <Link href="/blog-forex-expats-uae-residency-banking">Forex for expats in the UAE</Link> separates a residency question, a bank transfer, and a learning account. It is education. It is not legal or tax advice. <Link href="/blog-forex-mentorship-vs-self-study-dubai">Mentorship, self-study, and online courses in Dubai</Link> gives each format one job before you pay. <Link href="/blog-trading-journal-system-dubai">A trading journal system for busy professionals in Dubai</Link> is one file a short evening can finish. <Link href="/blog-forex-tax-record-keeping-uae">Forex record-keeping habits for UAE traders</Link> is a different folder: broker statements you could hand an adviser. That page is education. It is not tax advice. <Link href="/blog-forex-risk-framework-business-owners-dubai">A forex risk framework for business owners in Dubai</Link> is the weekly loss line a company week is not allowed to rewrite.               <Link href="/blog-executive-forex-study-schedule-dubai">How to fit forex learning around a busy executive schedule</Link> is the choice between a weekend one-to-one review and a weekday evening hour. <Link href="/blog-forex-training-family-office-abu-dhabi">Forex training for family offices and investors in Abu Dhabi</Link> keeps a learning amount apart from capital that already has a job.
            </p>
            <p>
              Before a private booking, three notes answer the questions that usually come first. <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link> is the list of currencies you may already live with, before a trading account. <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link> is the agenda after you sit down. <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">Private or group, when the numbers stay private</Link> is the room when a balance cannot be said aloud. <Link href="/blog-mt5-order-ticket-dubai">The MetaTrader 5 order ticket</Link> is the window that hour will point at. If the constraint is a rota, read <Link href="/blog-forex-training-doctors-engineers-bankers-uae">forex training for doctors, engineers and bankers</Link> before you promise a weekly seat.
            </p>
            <p>
              <Link href="/blog-forex-position-sizing-high-capital-uae">Position sizing for a high-capital account</Link> is the volume you type after a learning slice is written in dirhams. <Link href="/blog-forex-broker-due-diligence-uae">A forex broker checklist for UAE residents</Link> is what to read before that slice is deposited.
            </p>
            <p>
              <Link href="/blog-forex-performance-review-dubai">A weekly forex performance review</Link> is the twenty-five minutes you spend with the rows you already wrote. <Link href="/blog-evaluate-forex-mentor-teaching-uae">How to evaluate a mentor&apos;s teaching process</Link> is what to watch in a demo before you pay for a longer seat. The questions to ask the person are still in <Link href="/blog-choose-forex-mentor-dubai">how to choose a forex mentor</Link>.
            </p>
            <p>
              <Link href="/blog-private-one-to-one-forex-training-dubai">Private one-to-one forex training for a fortnight you can keep</Link> is the card for busy professionals who cannot attend every week. <Link href="/blog-premium-executive-forex-mentorship-dubai">Premium executive forex mentorship in Dubai</Link> is the brief that keeps existing wealth, and any adviser, apart from the chart.
            </p>
            <p>
              <Link href="/blog-private-vs-group-forex-classes-dubai">Private versus group classes in Dubai</Link> is the choice of room. One hour stays on your chart. The other follows a shared syllabus. Say which you mean when you write.
            </p>
            <p>
              <Link href="/blog-start-forex-trading-uae-mt5">How to start forex trading in the UAE with MT5</Link> is the install and the first sequence, before anyone asks you to click. Do this before the first ticket, not during it.
            </p>
            <p>
              <Link href="/terms">The terms of a booking</Link> say what a lesson is, that the fee is quoted in AED when you enquire, and that the broker account stays separate from that fee.
            </p>
            <h2>A reading order, then the page that books the seat</h2>
            <p>
              Two notes published on 2 January 2027 sit at the top of the cards.{" "}
              <Link href="/blog-one-to-one-forex-coaching-uae-personal-trainer">One-to-one forex coaching in the UAE</Link>{" "}
              is how a personal forex trainer in Dubai runs a private hour, including forex mentorship online.{" "}
              <Link href="/blog-forex-trading-course-uae-professionals">A forex trading course for UAE professionals</Link>{" "}
              is a first-month plan for Dubai, Abu Dhabi, and Sharjah. The notes for a narrower question sit at the top of the cards. <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link> is the list before a trading account. <Link href="/blog-private-forex-mentorship-hour-dubai">What one private mentorship hour contains</Link> is the agenda of a single sitting. <Link href="/blog-private-one-to-one-forex-training-dubai">Private one-to-one forex training for a fortnight you can keep</Link> is the gap between sittings. <Link href="/blog-premium-executive-forex-mentorship-dubai">Premium executive forex mentorship in Dubai</Link> is the brief before you pay, when wealth is already arranged. <Link href="/blog-forex-education-senior-executives-dubai">Forex education for senior executives in Dubai</Link> is the weekly capital routine. <Link href="/blog-premium-forex-programme-dubai">What a premium forex programme in Dubai should include</Link> is the checklist before you pay, including from Jumeirah or Dubai Hills. <Link href="/blog-forex-training-family-office-abu-dhabi">Forex training for family offices and investors in Abu Dhabi</Link> separates money set aside to learn from capital that already has a job. <Link href="/blog-forex-classes-palm-emirates-hills-business-bay">Forex classes for Palm Jumeirah, Emirates Hills and Business Bay</Link> is the commute, when home and desk are the question. <Link href="/blog-forex-mentorship-difc-professionals">Forex mentorship for DIFC professionals</Link> is the private hour when finance is already the job. <Link href="/blog-forex-coaching-entrepreneurs-flexible-week">Private forex coaching for an irregular week</Link> is for founders who cannot promise the same evening. <Link href="/blog-forex-trading-business-owners-uae">Forex education for business owners in the UAE</Link> is the money and the short week beside a company. <Link href="/blog-executive-forex-study-schedule-dubai">How a full week places the private hour</Link> covers Downtown Dubai, DIFC, Business Bay, the Marina, and Palm Jumeirah. <Link href="/blog-private-forex-mentorship-abu-dhabi">Private forex mentorship in Abu Dhabi</Link> is a one-to-one hour for a professional week in the capital. <Link href="/blog-forex-training-doctors-engineers-bankers-uae">Forex training for doctors, engineers and bankers</Link> is the same problem when the constraint is a rota. <Link href="/blog-executive-forex-coaching-dubai">Executive forex coaching in Dubai</Link> is a private hour around a company week. <Link href="/blog-forex-portfolio-diversification-uae">Forex beside a portfolio</Link> is for investors who already hold capital. <Link href="/blog-stock-trading-classes-near-me-dubai">Stock trading classes near me in Dubai</Link> is for a share, an index, or gold. <Link href="/blog-choose-forex-mentor-dubai">How to choose a forex mentor in Dubai</Link> is about the teacher, not the brochure.
            </p>
            <p>
              New to charts, and already in Dubai: <Link href="/blog-how-to-start-forex-trading-dubai">how to start forex trading in Dubai</Link> is the first month. The install steps stay in <Link href="/blog-start-forex-trading-uae-mt5">how to start with MT5</Link>. Which button to press on that chart is <Link href="/blog-forex-chart-timeframes-dubai">which timeframe to open before a class</Link>. The window you will be asked to read is <Link href="/blog-mt5-order-ticket-dubai">the MT5 order ticket</Link>. A stock or an index, rather than a currency pair, starts with <Link href="/blog-stock-market-course-dubai-first-weeks">the first weeks of a stock market course in Dubai</Link>. Then <Link href="/blog-currency-pairs-uae">how a pair is quoted</Link>, then <Link href="/blog-candlestick-patterns">candlesticks</Link>, then <Link href="/blog-market-structure">market structure</Link>. About to fund an account: <Link href="/blog-demo-vs-live-mt5-uae">demo versus live on MT5</Link>, then <Link href="/blog-forex-leverage-margin-mt5-uae">leverage and margin</Link>, then <Link href="/blog-forex-spreads-swaps-pip-value-uae">what a pip is worth</Link>. The advanced vocabulary, after you can point at a swing, is <Link href="/blog-smart-money-concepts">smart money concepts</Link>.
            </p>
            <p>
              A map search has three notes. <Link href="/blog-investing-classes-near-me-dubai">Investing classes near me in Dubai</Link> sorts forex, stocks, and gold. <Link href="/blog-personal-finance-classes-near-me-dubai">Personal finance classes near me in Dubai</Link> is the budget-class search. <Link href="/blog-forex-classes-near-me-dubai">Forex classes near me in Dubai</Link> is the visit checklist once you already know you want forex. <Link href="/blog-private-and-group-forex-classes-dubai">Using a private hour and a group class in the same month</Link> is the split of work if you want both. The choice between them stays in <Link href="/blog-private-vs-group-forex-classes-dubai">private versus group</Link>. <Link href="/blog-currency-pairs-uae">Currency pairs</Link>, <Link href="/blog-forex-leverage-margin-mt5-uae">leverage and margin</Link>, and <Link href="/blog-start-forex-trading-uae-mt5">how to start with MT5</Link> are the notes before the first ticket. Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain are in <Link href="/blog-forex-classes-ajman-ras-al-khaimah">forex classes in the northern emirates</Link>. What the booked hour contains is <Link href="/blog-live-forex-trading-session-dubai">a live forex session in Dubai</Link>. What to study before either booking is <Link href="/blog-forex-education-uae">forex education in the UAE</Link>. A day job changes the hour, which is <Link href="/blog-forex-classes-working-professionals-dubai">classes for working professionals</Link>. The shared hour after that job is <Link href="/blog-evening-group-forex-classes-dubai">evening group classes on Gulf Standard Time</Link>. The first one-to-one sitting is <Link href="/blog-first-private-forex-lesson-dubai">what to bring and ask in a first private lesson</Link>.
            </p>
            <h2>Which note answers which question</h2>
            <p>
              Use this table when you know the question and you do not want to scroll the cards. The article is the reading. The other links are the pages that book or explain the school.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>You are trying to decide</th>
                    <th>Open this</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>One-to-one forex coaching in the UAE, or a personal forex trainer in Dubai</td>
                    <td><Link href="/blog-one-to-one-forex-coaching-uae-personal-trainer">One-to-one forex coaching in the UAE</Link></td>
                  </tr>
                  <tr>
                    <td>A forex trading course for a professional in Dubai, Abu Dhabi, or Sharjah</td>
                    <td><Link href="/blog-forex-trading-course-uae-professionals">Forex trading course in the UAE</Link></td>
                  </tr>
                  <tr>
                    <td>A chart to send before a private hour, without the balance or the login</td>
                    <td><Link href="/blog-crop-forex-chart-before-mentor-dubai">Crop a forex chart before you send it</Link></td>
                  </tr>
                  <tr>
                    <td>A work week that mostly repeats, and one evening that may still die</td>
                    <td><Link href="/blog-primary-and-fallback-forex-hour-dubai">A primary hour and a fallback</Link></td>
                  </tr>
                  <tr>
                    <td>The hour is already booked, and you still do not know which side of Dubai you will be on</td>
                    <td><Link href="/blog-confirm-private-forex-hour-day-before-dubai">Confirm a private forex hour the day before</Link></td>
                  </tr>
                  <tr>
                    <td>A week after a first private hour, and a choice between another private hour and the group</td>
                    <td><Link href="/blog-week-after-first-private-forex-hour-dubai">A week after your first private forex hour</Link></td>
                  </tr>
                  <tr>
                    <td>One personal transfer, and a forex course before any of it is named as a broker balance</td>
                    <td><Link href="/blog-forex-course-lump-sum-business-owners-dubai">Lump sum before a forex course</Link></td>
                  </tr>
                  <tr>
                    <td>A private hour in which a mentor looks at results you already have, from Abu Dhabi or DIFC</td>
                    <td><Link href="/blog-one-to-one-forex-mentor-review-results-abu-dhabi-difc">Review your own results with a mentor</Link></td>
                  </tr>
                  <tr>
                    <td>Two mentors, and a first call before either demo is booked</td>
                    <td><Link href="/blog-compare-one-to-one-forex-mentors-dubai">Compare one-to-one forex mentors on a first call</Link></td>
                  </tr>
                  <tr>
                    <td>A forex course when you already hold stocks and a property</td>
                    <td><Link href="/blog-forex-course-stocks-property-investors-dubai">Forex course for stock and property investors</Link></td>
                  </tr>
                  <tr>
                    <td>Home or a desk in Dubai Marina or Jumeirah Lakes Towers</td>
                    <td><Link href="/blog-private-forex-training-dubai-marina-jlt">Private forex training for Dubai Marina and JLT</Link></td>
                  </tr>
                  <tr>
                    <td>One week away from Dubai, with an hour you can still keep or a blank you should name</td>
                    <td><Link href="/blog-private-forex-routine-travel-week-dubai">A private forex routine for a travel week</Link></td>
                  </tr>
                  <tr>
                    <td>What to write in the fifteen minutes after a private lesson</td>
                    <td><Link href="/blog-after-private-forex-lesson-dubai">After a private forex lesson in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>Two principals who need the same chart in one sitting</td>
                    <td><Link href="/blog-private-forex-hour-two-decision-makers-dubai">A private hour for two decision-makers</Link></td>
                  </tr>
                  <tr>
                    <td>Restarting a private hour after several quiet weeks</td>
                    <td><Link href="/blog-return-private-forex-mentorship-dubai">Returning to private forex mentorship after a gap</Link></td>
                  </tr>
                  <tr>
                    <td>Which dirhams a private hour is allowed to see</td>
                    <td><Link href="/blog-personal-capital-map-before-forex-dubai">A personal capital map before forex study</Link></td>
                  </tr>
                  <tr>
                    <td>Whether account size can be said in a group</td>
                    <td><Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">Private or group, when the numbers stay private</Link></td>
                  </tr>
                  <tr>
                    <td>What a premium forex programme should contain before you pay</td>
                    <td><Link href="/blog-premium-forex-programme-dubai">A premium forex programme in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>Which chart a private hour opens when you already watch several markets</td>
                    <td><Link href="/blog-one-symbol-private-forex-hour-dubai">One symbol for a private forex hour</Link></td>
                  </tr>
                  <tr>
                    <td>Residency, a bank account, and a forex account, kept as three questions</td>
                    <td><Link href="/blog-forex-expats-uae-residency-banking">Forex for expats in the UAE</Link></td>
                  </tr>
                  <tr>
                    <td>Whether to self-study, take a live online course, or book a mentor</td>
                    <td><Link href="/blog-forex-mentorship-vs-self-study-dubai">Mentorship, self-study, and online courses</Link></td>
                  </tr>
                  <tr>
                    <td>One journal file a short evening in Dubai can finish</td>
                    <td><Link href="/blog-trading-journal-system-dubai">A trading journal system for busy professionals</Link></td>
                  </tr>
                  <tr>
                    <td>Broker statements to keep for an adviser, without tax advice</td>
                    <td><Link href="/blog-forex-tax-record-keeping-uae">Forex record-keeping habits for UAE traders</Link></td>
                  </tr>
                  <tr>
                    <td>A written risk framework for a business owner in Dubai</td>
                    <td><Link href="/blog-forex-risk-framework-business-owners-dubai">Forex risk framework for business owners</Link></td>
                  </tr>
                  <tr>
                    <td>A weekend one-to-one review or a weekday evening hour</td>
                    <td><Link href="/blog-executive-forex-study-schedule-dubai">Forex study schedule for a busy executive week</Link></td>
                  </tr>
                  <tr>
                    <td>Currency exposure you may already have, before a forex account, from Abu Dhabi</td>
                    <td><Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency exposure for Abu Dhabi professionals</Link></td>
                  </tr>
                  <tr>
                    <td>What happens inside one private mentorship hour</td>
                    <td><Link href="/blog-private-forex-mentorship-hour-dubai">What one private hour contains</Link></td>
                  </tr>
                  <tr>
                    <td>How a large balance becomes a volume on MT5</td>
                    <td><Link href="/blog-forex-position-sizing-high-capital-uae">Position sizing for a high-capital account</Link></td>
                  </tr>
                  <tr>
                    <td>What to read before you deposit at a forex broker</td>
                    <td><Link href="/blog-forex-broker-due-diligence-uae">A forex broker checklist for UAE residents</Link></td>
                  </tr>
                  <tr>
                    <td>A twenty-five minute review of the week you already traded</td>
                    <td><Link href="/blog-forex-performance-review-dubai">Weekly forex performance review in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>What to watch in a demo before you pay for a longer seat</td>
                    <td><Link href="/blog-evaluate-forex-mentor-teaching-uae">A mentor&apos;s teaching process</Link></td>
                  </tr>
                  <tr>
                    <td>One private hour a fortnight, for a busy professional</td>
                    <td><Link href="/blog-private-one-to-one-forex-training-dubai">Private one-to-one forex training in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>A brief before executive mentorship, when you already hold capital</td>
                    <td><Link href="/blog-premium-executive-forex-mentorship-dubai">Premium executive forex mentorship in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>A weekly capital routine for a senior executive in Dubai</td>
                    <td><Link href="/blog-forex-education-senior-executives-dubai">Forex education for senior executives</Link></td>
                  </tr>
                  <tr>
                    <td>A page a spouse or CFO can read before you book</td>
                    <td><Link href="/blog-forex-study-note-spouse-cfo-dubai">A forex study note for a spouse or CFO</Link></td>
                  </tr>
                  <tr>
                    <td>Family office or own capital in Abu Dhabi, kept apart from a learning account</td>
                    <td><Link href="/blog-forex-training-family-office-abu-dhabi">Forex training for family offices and investors in Abu Dhabi</Link></td>
                  </tr>
                  <tr>
                    <td>Home on Palm Jumeirah or in Emirates Hills, or a desk in Business Bay</td>
                    <td><Link href="/blog-forex-classes-palm-emirates-hills-business-bay">Forex classes for those neighbourhoods</Link></td>
                  </tr>
                  <tr>
                    <td>A private hour when you already work in finance in DIFC</td>
                    <td><Link href="/blog-forex-mentorship-difc-professionals">Forex mentorship for DIFC professionals</Link></td>
                  </tr>
                  <tr>
                    <td>A founder whose week will not repeat, including Palm Jumeirah, Emirates Hills, or Business Bay</td>
                    <td><Link href="/blog-forex-coaching-entrepreneurs-flexible-week">Private forex coaching for an irregular week</Link></td>
                  </tr>
                  <tr>
                    <td>Company cash, a trading balance, and a short week for a founder</td>
                    <td><Link href="/blog-forex-trading-business-owners-uae">Forex education for business owners in the UAE</Link></td>
                  </tr>
                  <tr>
                    <td>A major release falls on the same day as the private hour</td>
                    <td><Link href="/blog-forex-news-day-private-hour-dubai">A private forex hour on a news day</Link></td>
                  </tr>
                  <tr>
                    <td>Private mentorship from Abu Dhabi, around a working week</td>
                    <td><Link href="/blog-private-forex-mentorship-abu-dhabi">Private forex mentorship in Abu Dhabi</Link></td>
                  </tr>
                  <tr>
                    <td>A rota: doctor, engineer, or banker</td>
                    <td><Link href="/blog-forex-training-doctors-engineers-bankers-uae">Forex training for doctors, engineers and bankers</Link></td>
                  </tr>
                  <tr>
                    <td>A private hour around a company calendar</td>
                    <td><Link href="/blog-executive-forex-coaching-dubai">Executive forex coaching in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>Whether forex belongs beside capital you already hold</td>
                    <td><Link href="/blog-forex-portfolio-diversification-uae">Forex and a portfolio</Link></td>
                  </tr>
                  <tr>
                    <td>What a booking is, and what the broker account is not</td>
                    <td><Link href="/terms">Terms</Link></td>
                  </tr>
                  <tr>
                    <td>Stock trading classes near me, a share, or an index</td>
                    <td><Link href="/blog-stock-trading-classes-near-me-dubai">Stock trading classes near me in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>Who teaches the hour, before you pay</td>
                    <td><Link href="/blog-choose-forex-mentor-dubai">How to choose a forex mentor in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>What the order window is asking for</td>
                    <td><Link href="/blog-mt5-order-ticket-dubai">The MT5 order ticket</Link></td>
                  </tr>
                  <tr>
                    <td>Installing MetaTrader 5 before the first class</td>
                    <td><Link href="/blog-start-forex-trading-uae-mt5">How to start with MT5</Link></td>
                  </tr>
                  <tr>
                    <td>Private one-to-one or a group class</td>
                    <td><Link href="/blog-private-vs-group-forex-classes-dubai">Private versus group</Link></td>
                  </tr>
                  <tr>
                    <td>Personal finance classes near me, or a budget class versus a chart class</td>
                    <td><Link href="/blog-personal-finance-classes-near-me-dubai">Personal finance classes near me in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>A private hour and a group class in the same month</td>
                    <td><Link href="/blog-private-and-group-forex-classes-dubai">How to use both formats</Link></td>
                  </tr>
                  <tr>
                    <td>Margin, free margin, and the leverage ratio on MT5</td>
                    <td><Link href="/blog-forex-leverage-margin-mt5-uae">Leverage and margin</Link></td>
                  </tr>
                  <tr>
                    <td>Which chart button to have open before the hour</td>
                    <td><Link href="/blog-forex-chart-timeframes-dubai">Chart timeframes for a Dubai class</Link></td>
                  </tr>
                  <tr>
                    <td>What to carry into a first private hour, and what to ask</td>
                    <td><Link href="/blog-first-private-forex-lesson-dubai">First private lesson in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>Whether a group class can sit after work on UAE time</td>
                    <td><Link href="/blog-evening-group-forex-classes-dubai">Evening group classes</Link></td>
                  </tr>
                  <tr>
                    <td>What actually happens once the hour is booked</td>
                    <td><Link href="/blog-live-forex-trading-session-dubai">A live forex session in Dubai</Link></td>
                  </tr>
                  <tr>
                    <td>Which track, in teaching order</td>
                    <td><Link href="/courses">Forex course tracks</Link></td>
                  </tr>
                  <tr>
                    <td>Drive from Abu Dhabi, or take the same course online</td>
                    <td><Link href="/forex-course-abu-dhabi">Forex course for Abu Dhabi</Link></td>
                  </tr>
                  <tr>
                    <td>What a liquidity sweep or an order block means, before the advanced class</td>
                    <td><Link href="/blog-smart-money-concepts">Smart money concepts</Link></td>
                  </tr>
                  <tr>
                    <td>How to read the 5.0 Google listing without a quote written here</td>
                    <td><Link href="/success-stories">Reviews</Link></td>
                  </tr>
                  <tr>
                    <td>The message that gets a time and a fee in AED</td>
                    <td><Link href="/contact">Contact</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              These pages are the seat, once the reading has done its job. The classroom is in Dubai, UAE. Online classes use Gulf Standard Time in every emirate.
            </p>
            <ul className="guide-list">
              <li>
                <Link href="/courses">Forex course tracks</Link> lists Basic to Intermediate and Advanced Institutional Strategies in teaching order.
              </li>
              <li>
                <Link href="/forex-academy-in-dubai">Forex academy in Dubai</Link> is the city page: the classroom is in Dubai, UAE, and the same tracks run online on Gulf Standard Time.
              </li>
              <li>
                <Link href="/forex-training-academy-dubai">Forex training academy in Dubai</Link> is the in-person school day. <Link href="/forex-training-academy-uae">Forex training academy in the UAE</Link> is the same teaching from another emirate.
              </li>
              <li>
                <Link href="/private-group-forex-training-dubai">Private and group forex training in Dubai</Link> is the choice of room: your chart, or a shared time.
              </li>
              <li>
                <Link href="/forex-mentorship-dubai">Forex mentorship in Dubai</Link> is the longer private relationship with Gopi Chandran, after you know you want more than one sitting.
              </li>
              <li>
                <Link href="/forex-course-abu-dhabi">Forex course for Abu Dhabi</Link> is the drive-or-online choice for people in the capital. The classroom stays in Dubai.
              </li>
              <li>
                <Link href="/why-choose-us">The enrolment checklist</Link> is six lines: the teacher, the track, the room, the broker, the reviews, and the AED quote.
              </li>
              <li>
                <Link href="/success-stories">Google reviews</Link> explains how to read the 5.0 listing. Quotes stay on Google.
              </li>
              <li>
                <Link href="/contact">Contact</Link> is where you send the track, the format, and your emirate. WhatsApp is +971 55 904 7030.
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">LATEST ARTICLES</span>
              <h2>Start with whichever topic fits where you are</h2>
            </div>
            <div className="blog-grid">
              {posts.map((post) => (
                <a href={post.href} className="blog-card reveal" key={post.href}>
                  <div className="blog-card-thumb">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      {post.icon}
                    </svg>
                  </div>
                  <div className="blog-card-body">
                    <span className="cat">{post.cat}</span>
                    <h3>{post.title}</h3>
                    <p>{post.desc}</p>
                    <span className="meta">By Gopi Chandran · {post.time}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="tight">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">BEFORE YOU PICK A CARD</span>
              <h2>Questions about these notes</h2>
            </div>
            <div className="faq-list reveal">
              {blogFaq.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <span className="plus">+</span>
                  </summary>
                  <p>{item.text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="tight soft">
          <div className="container">
            <div className="cta-banner reveal">
              <div>
                <h2>Want this taught live, with your chart on the screen?</h2>
                <p>The Dubai courses, and the same classes online across the UAE, cover these topics with practical sessions on an SCA-regulated broker. Fees are quoted in AED.</p>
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
