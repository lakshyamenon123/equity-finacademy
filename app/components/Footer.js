import Link from "next/link";
import OpenChatLink from "./OpenChatLink";
import { EQUITY_GLOBAL, EQUITY_GLOBAL_ENGLISH } from "../lib/videos";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="footer-cta-kicker">Dubai, UAE · Open 7 days a week</p>
            <p className="footer-cta-title">Book a private 1-to-1 meeting with mentor Gopi Chandran.</p>
          </div>
          <div className="cta-row">
            <Link href="/book-meeting" className="btn btn-light">
              Book a 1-to-1 meeting with the mentor
            </Link>
            <Link href="/free-demo" className="btn btn-light">
              Free demo class
            </Link>
            <a href="https://wa.me/971559047030" className="btn btn-light" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href="tel:+971559047030" className="btn btn-ghost">
              +971 55 904 7030
            </a>
            <OpenChatLink className="btn btn-ghost">Enquire</OpenChatLink>
          </div>
        </div>

        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <strong>EQUITY</strong> FIN ACADEMY
            </Link>
            <p>Forex training in Dubai, UAE, and online across the UAE. Group classes, private one-to-one lessons, and live trading sessions.</p>
            <div className="social-row" style={{ marginTop: 16 }}>
              <a
                href="https://www.instagram.com/equity_global/"
                aria-label="Equity Global on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="4" y="4" width="16" height="16" rx="4" />
                  <circle cx="12" cy="12" r="3.4" />
                  <circle cx="16.6" cy="7.4" r="0.6" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={EQUITY_GLOBAL_ENGLISH.url}
                aria-label="Equity Global English on YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="6" width="18" height="12" rx="3" />
                  <path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={EQUITY_GLOBAL.url}
                aria-label="Equity Global on YouTube, Malayalam"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="6" width="18" height="12" rx="3" />
                  <path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
            <p className="footer-yt">
              <a href={EQUITY_GLOBAL_ENGLISH.url} target="_blank" rel="noopener noreferrer">
                YouTube · English
              </a>
              <a href={EQUITY_GLOBAL.url} target="_blank" rel="noopener noreferrer">
                YouTube · Malayalam
              </a>
              <a href="https://www.facebook.com/equityglobal3" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://www.tiktok.com/@equityglobal3" target="_blank" rel="noopener noreferrer">
                TikTok
              </a>
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h3>Explore</h3>
              <Link href="/">Home</Link>
              <Link href="/free-demo">Free Demo Class</Link>
              <Link href="/book-meeting">Book a 1-to-1 meeting with the mentor</Link>
              <Link href="/private-forex-mentor-dubai">Forex Mentor in Dubai</Link>
              <Link href="/free-trading-plan">Free Trading Plan</Link>
              <Link href="/executive-market-briefing">Executive Market Briefing</Link>
              <Link href="/about">About Us</Link>
              <Link href="/gopi-chandran">Gopi Chandran</Link>
              <Link href="/why-choose-us">Why Choose Us</Link>
              <Link href="/courses">Forex Courses</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/forex-academy-in-dubai">Learning Forex in Dubai</Link>
              <Link href="/forex-training-academy-dubai">In-Person Forex Training Dubai</Link>
              <Link href="/forex-training-academy-uae">Learn forex trading in the UAE</Link>
              <Link href="/private-group-forex-training-dubai">Private vs Group Classes</Link>
              <Link href="/best-forex-course-dubai">How to Choose a Forex Course</Link>
              <Link href="/best-forex-academy-dubai">Choose a Forex Academy in Dubai</Link>
              <Link href="/forex-course-abu-dhabi">Forex trading classes in Abu Dhabi</Link>
              <Link href="/forex-course-sharjah">Forex Course in Sharjah</Link>
              <Link href="/online-forex-course-uae">Online Forex Course UAE</Link>
              <Link href="/stock-market-course-dubai">Stock Market Course Dubai</Link>
              <Link href="/forex-course-fees-dubai">Forex Course Fees Dubai</Link>
              <Link href="/forex-mentorship-dubai">Forex Mentorship Dubai</Link>
              <Link href="/smc-ict-trading-course-dubai">SMC and ICT Course</Link>
              <Link href="/weekend-forex-classes-dubai">Weekend Forex Classes</Link>
            </div>
            <div className="footer-col">
              <h3>Learn</h3>
              <Link href="/blog">Blog</Link>
              <Link href="/blog-best-forex-academy-dubai-executive-checklist">Executive Academy Checklist</Link>
              <Link href="/blog-forex-course-fees-dubai-private-vs-group">Forex Course Fees: Private vs Group</Link>
              <Link href="/blog-choose-forex-mentor-gold-xauusd-dubai">Forex Mentor for Gold</Link>
              <Link href="/blog-best-forex-trading-course-abu-dhabi">Best Forex Trading Course in Abu Dhabi</Link>
              <Link href="/blog-best-forex-institute-dubai">Questions for a Forex Institute in Dubai</Link>
              <Link href="/blog-private-forex-hour-room-difc-marina-palm">The Room for a Private Forex Hour</Link>
              <Link href="/blog-risk-budget-forex-wealth-growth-dubai">A Risk Budget Before Forex</Link>
              <Link href="/blog-compare-one-to-one-forex-mentors-dubai">Compare Mentors on a First Call</Link>
              <Link href="/blog-private-executive-forex-mentorship-diary-dubai">Executive Mentorship Diary</Link>
              <Link href="/blog-group-or-private-forex-question-dubai">Group or Private: Write the Question</Link>
              <Link href="/blog-forex-news-day-private-hour-dubai">Private Hour on a News Day</Link>
              <Link href="/blog-forex-study-note-spouse-cfo-dubai">Note for a Spouse or CFO</Link>
              <Link href="/blog-personal-capital-map-before-forex-dubai">Personal Capital Map</Link>
              <Link href="/blog-private-or-group-when-the-numbers-are-private-dubai">Private or Group, When Numbers Stay Private</Link>
              <Link href="/blog-return-private-forex-mentorship-dubai">Return to Private Mentorship</Link>
              <Link href="/blog-one-symbol-private-forex-hour-dubai">One Symbol for a Private Hour</Link>
              <Link href="/blog-trading-classes-dubai-formats-fees">Trading Classes in Dubai</Link>
              <Link href="/blog-premium-forex-programme-dubai">Premium Forex Programme</Link>
              <Link href="/blog-forex-expats-uae-residency-banking">Forex for Expats in the UAE</Link>
              <Link href="/blog-forex-mentorship-vs-self-study-dubai">Mentorship, Self-Study, or a Course</Link>
              <Link href="/blog-trading-journal-system-dubai">Trading Journal System</Link>
              <Link href="/blog-forex-tax-record-keeping-uae">Forex Record-Keeping Habits</Link>
              <Link href="/blog-forex-risk-framework-business-owners-dubai">Risk Framework for Business Owners</Link>
              <Link href="/blog-executive-forex-study-schedule-dubai">Executive Forex Study Schedule</Link>
              <Link href="/blog-currency-exposure-abu-dhabi-professionals">Currency Exposure in Abu Dhabi</Link>
              <Link href="/blog-forex-course-dubai-free-demo-to-live-trading">Free Demo to Live Trading</Link>
              <Link href="/blog-private-forex-mentor-dubai-one-to-one-meeting">Private Forex Mentor: 1-to-1 Meeting</Link>
              <Link href="/blog-forex-trading-course-dubai-serious-adults">Forex Trading Course for Serious Adults</Link>
              <Link href="/blog-private-forex-mentorship-hour-dubai">One Private Mentorship Hour</Link>
              <Link href="/blog-forex-position-sizing-high-capital-uae">Position Size for a Large Account</Link>
              <Link href="/blog-forex-broker-due-diligence-uae">Forex Broker Checklist</Link>
              <Link href="/blog-private-one-to-one-forex-training-dubai">Private One-to-One Forex Training</Link>
              <Link href="/blog-premium-executive-forex-mentorship-dubai">Executive Mentorship Brief</Link>
              <Link href="/blog-forex-education-senior-executives-dubai">Senior Executive Forex Routine</Link>
              <Link href="/blog-forex-training-family-office-abu-dhabi">Family Office Forex Training</Link>
              <Link href="/blog-forex-classes-palm-emirates-hills-business-bay">Palm, Emirates Hills, Business Bay</Link>
              <Link href="/blog-forex-mentorship-difc-professionals">DIFC Forex Mentorship</Link>
              <Link href="/blog-forex-coaching-entrepreneurs-flexible-week">Coaching for an Irregular Week</Link>
              <Link href="/blog-forex-trading-business-owners-uae">Forex for Business Owners</Link>
              <Link href="/blog-private-forex-mentorship-abu-dhabi">Private Mentorship in Abu Dhabi</Link>
              <Link href="/blog-forex-training-doctors-engineers-bankers-uae">Doctors, Engineers and Bankers</Link>
              <Link href="/blog-executive-forex-coaching-dubai">Executive Forex Coaching</Link>
              <Link href="/blog-forex-portfolio-diversification-uae">Forex and a Portfolio</Link>
              <Link href="/blog-stock-trading-classes-near-me-dubai">Stock Trading Classes Near Me</Link>
              <Link href="/blog-choose-forex-mentor-dubai">Choose a Forex Mentor</Link>
              <Link href="/blog-forex-chart-timeframes-dubai">Chart Timeframes for Class</Link>
              <Link href="/blog-mt5-order-ticket-dubai">The MT5 Order Ticket</Link>
              <Link href="/blog-first-private-forex-lesson-dubai">First Private Lesson in Dubai</Link>
              <Link href="/blog-evening-group-forex-classes-dubai">Evening Group Classes</Link>
              <Link href="/blog-live-forex-trading-session-dubai">Live Forex Session in Dubai</Link>
              <Link href="/blog-forex-classes-ajman-ras-al-khaimah">Classes in the Northern Emirates</Link>
              <Link href="/blog-how-to-start-forex-trading-dubai">Start Forex Trading in Dubai</Link>
              <Link href="/blog-stock-market-course-dubai-first-weeks">Stock Course: First Weeks</Link>
              <Link href="/blog-investing-classes-near-me-dubai">Investing Classes Near Me</Link>
              <Link href="/blog-personal-finance-classes-near-me-dubai">Personal Finance Classes Near Me</Link>
              <Link href="/blog-private-and-group-forex-classes-dubai">Private and Group Classes Together</Link>
              <Link href="/blog-forex-leverage-margin-mt5-uae">Leverage and Margin on MT5</Link>
              <Link href="/blog-forex-spreads-swaps-pip-value-uae">Spreads, Swaps, and Pip Value</Link>
              <Link href="/blog-prepare-group-forex-class-dubai">Prepare for a Group Class</Link>
              <Link href="/blog-gold-xauusd-course-dubai">Gold (XAUUSD) Course</Link>
              <Link href="/blog-group-forex-classes-friends-dubai">Group Classes for Friends</Link>
              <Link href="/blog-forex-classes-near-me-dubai">Forex Classes Near Me in Dubai</Link>
              <Link href="/blog-forex-education-uae">Forex Education in the UAE</Link>
              <Link href="/blog-personal-forex-coaching-uae">Personal Coaching Plan</Link>
              <Link href="/blog-forex-trading-plan-uae">Trading Plan and Journal</Link>
              <Link href="/blog-forex-classes-working-professionals-dubai">Classes for Professionals</Link>
              <Link href="/blog-demo-vs-live-mt5-uae">Demo vs Live on MT5</Link>
              <Link href="/blog-smart-money-concepts">Smart Money Concepts</Link>
              <Link href="/blog-forex-trading-courses-dubai">Forex Course Syllabus</Link>
              <Link href="/blog-one-to-one-forex-classes-dubai">One-to-One Class Prep</Link>
              <Link href="/blog-private-vs-group-forex-classes-dubai">Private vs Group Classes</Link>
              <Link href="/blog-start-forex-trading-uae-mt5">Start Forex with MT5</Link>
              <Link href="/blog-choose-forex-academy-uae">Choose a Forex Academy</Link>
              <Link href="/blog-forex-course-dubai-beginners">Beginner Course Guide</Link>
              <Link href="/blog-forex-market-hours-dubai">Forex Market Hours in Dubai</Link>
              <Link href="/blog-support-and-resistance-forex">Support and Resistance</Link>
              <Link href="/faq">FAQ</Link>
            </div>
            <div className="footer-col">
              <h3>Company</h3>
              <Link href="/equiti-review-uae-gcc">Open an Equiti Account</Link>
              <Link href="/success-stories">Reviews</Link>
              <Link href="/contact">Contact Us</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
            <div className="footer-col">
              <h3>Get in Touch</h3>
              <span>Dubai, UAE</span>
              <a href="tel:+971559047030">+971 55 904 7030</a>
            </div>
          </div>
        </div>

        <div className="copyright">© {new Date().getFullYear()} Equity Fin Academy, Dubai, UAE. All rights reserved.</div>
      </div>
    </footer>
  );
}
