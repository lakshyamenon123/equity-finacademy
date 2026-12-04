import Link from "next/link";
import FaqList from "../components/FaqList";
import EquitiArticle from "../components/EquitiArticle";
import { EquitiLink } from "../components/EquitiCta";
import { pageMetadata } from "../lib/seo";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "../lib/schema";
import { EQUITI_DISCLOSURE } from "../lib/equiti";

const path = "/equiti-review-uae-gcc";
const headline = "Equiti Review 2026 for UAE and GCC Traders";
const description =
  "An independent Equiti review for UAE, Kuwait, Qatar, Oman and Bahrain. How the account works, which entity you join, and how to open MT5. Trading is risky.";

const faqs = [
  {
    q: "Is this a review or a sales page?",
    text: "Both, and that should be explicit. I can earn a commission if you open and trade through my link. You should still verify the firm yourself.",
  },
  {
    q: "Is Equiti regulated in the UAE?",
    text: "Equiti Group has a UAE-licensed firm. The link on this page opens a Seychelles application. Those are different contracts. Read the name on yours.",
  },
  {
    q: "What is the minimum deposit?",
    text: "For the Standard application this link opens, Equiti’s Seychelles accounts page listed a $30 minimum on 4 December 2026. Confirm the live figure in the portal.",
  },
  {
    q: "Do you teach on this same account?",
    text: "Academy classes currently use StarTrader, an SCA-regulated broker, for practical sessions. Equiti is offered here as an introducing-broker option. The course and the broker deposit are separate decisions.",
  },
];

export const metadata = pageMetadata({
  title: "Equiti Review 2026 for UAE and GCC Traders | Equity Fin Academy",
  description,
  keywords:
    "equiti review, equiti review UAE, equiti broker UAE, equiti Seychelles, Equiti Brokerage (Seychelles) Limited, equiti MT5, equiti standard account",
  path,
  type: "article",
});

export default function EquitiReviewPage() {
  return (
    <EquitiArticle
      path={path}
      eyebrow="INDEPENDENT REVIEW"
      headline={headline}
      crumb="Equiti Review"
      schemas={[
        articleSchema({
          headline,
          description,
          path,
          datePublished: "2026-12-04",
          dateModified: "2026-12-04",
          type: "Article",
        }),
        faqPageSchema(faqs),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Equiti Review", path },
        ]),
      ]}
    >
      <p>{EQUITI_DISCLOSURE}</p>
      <p>
        This review is for people in the UAE, Kuwait, Qatar, Oman and Bahrain — and for readers elsewhere Equiti may accept — who want a clear picture before they open an account. It is written by Gopi Chandran of Equity Fin Academy in Dubai. The academy teaches forex. It is not the broker, it does not hold your money, and it will not ask for your trading password.
      </p>
      <p>
        If you decide to apply, use my introducing-broker link: <EquitiLink>Open an Equiti account</EquitiLink>. Use it only after you have read the disclosure and the entity section below.
      </p>

      <h2 id="entity">Which Equiti entity this link opens</h2>
      <p>Equiti is a group with more than one licensed firm. That matters more than the logo.</p>
      <p>
        The link on this page redirects to Equiti’s Seychelles client portal and opens a <strong>Standard</strong> account application (
        <a href="https://portal.equiticlients.com/sc/register/" target="_blank" rel="noopener noreferrer">
          portal.equiticlients.com/sc/register/
        </a>
        ). The firm named on Equiti’s Seychelles legal pages is <strong>Equiti Brokerage (Seychelles) Limited</strong>, registration number 8428558-1, First Floor, Marina House, Eden Island, Republic of Seychelles. It is authorised by the Seychelles FSA under licence <strong>SD064</strong> as a Securities Dealers Broker. Equiti describes that firm as an execution-only, mark-to-market STP broker: it does not provide investment advice.
      </p>
      <p>
        The group also includes <strong>Equiti Securities Currencies Brokers LLC</strong>, licensed in the UAE by the Securities and Commodities Authority (also referred to as the Capital Market Authority). That firm has its own site and its own terms. It is not automatically the firm you contract with when you use this link. The difference is set out on the{" "}
        <Link href="/equiti-uae-sca-vs-seychelles-account">UAE SCA firm versus the Seychelles referral account</Link> page.
      </p>
      <p>
        Before you deposit, read the legal name on the application and the agreement, then look that name up on the regulator’s public register yourself. A partner manager has confirmed to me that UAE residents may use this link. You should still do that check. A listing is not a promise that a trade will be profitable, or that a withdrawal will be instant.
      </p>
      <p>
        Equiti’s Seychelles legal pages state that the offer is not intended for people in the United States, Belgium, Canada or Japan, or where that business would be unlawful. If you live in one of those places, do not use this link.
      </p>

      <h2 id="pricing">Platforms, account types and pricing</h2>
      <p>
        On the Seychelles site, Equiti offers TradingView, MetaTrader 4 and MetaTrader 5, depending on the account. My link opens a <strong>Standard</strong> application.
      </p>
      <p>
        Figures below were published on Equiti’s Seychelles accounts page on 4 December 2026. They can change. Confirm them on Equiti’s site and in the platform before you rely on them.
      </p>
      <ul className="guide-list">
        <li>
          <strong>Classic:</strong> no minimum deposit listed, average spreads of 1.6 pips, $0 commission, MT5, leverage up to 1:2000 as then published.
        </li>
        <li>
          <strong>Standard (the application this link opens):</strong> the same official page listed a mid-tier account with a $30 minimum, average spreads of 1.4 pips, $0 commission, and MT4 plus MT5, leverage up to 1:2000. Confirm the live label and numbers when you apply.
        </li>
        <li>
          <strong>Premier:</strong> spreads from 0.0 pips, deposits from $100, US$3.50 per lot per side, plus TradingView, MT4 and MT5, leverage up to 1:2000 as then published.
        </li>
      </ul>
      <p>
        High leverage reduces the cash you must post and magnifies losses. A figure of 1:2000 is not a target size. If you are used to a UAE-regulated account, the leverage and protections on a Seychelles contract will not be the same. Read the agreement, including withdrawal terms, before you fund.
      </p>
      <p>
        Equiti also lists a welcome bonus on that accounts page. I am not recommending it here. If you see a bonus in the portal, read its terms. Bonus credit is often not withdrawable and can change other conditions, such as leverage, while it is active.
      </p>

      <h2 id="markets">Gold, forex and other markets</h2>
      <p>
        Equiti’s Seychelles product pages list forex pairs and commodity CFDs, including gold. You do not own the metal; you are trading a leveraged contract on the price. On 4 December 2026, Equiti’s commodities table gave these typical figures for rolling <strong>XAUUSD</strong> during London and New York hours, noting that live conditions can differ:
      </p>
      <ul className="guide-list">
        <li>Typical spread: 0.28</li>
        <li>Fixed margin: 0.20%</li>
        <li>Contract size: 100 troy ounces per 1.0 lot</li>
        <li>Profit or loss: USD 100 per $1 move in gold, per lot</li>
        <li>Minimum trade size: 0.01 lot (1 ounce, on that specification)</li>
      </ul>
      <p>
        A 0.01 lot is therefore about USD 1 per $1 move, before spread, swap and any commission. Overnight financing is a separate cost if you hold past rollover. Equiti also warns that leverage can be reduced around market close and major news. Before you trade, open the XAUUSD specification in MT5 and write down the contract size, the spread you actually see, the swap, and the leverage on your account. Do the same for forex, oil or indices. The sales page is not the ticket. A longer note on that gold contract, written for Kuwait and the rest of the GCC, is{" "}
        <Link href="/equiti-gold-trading-kuwait-gcc">trading gold (XAUUSD) with Equiti on MT5</Link>.
      </p>

      <h2 id="open">How to open an account</h2>
      <ol className="guide-list">
        <li>
          Open the <EquitiLink>introducing-broker link</EquitiLink> so the application is tied to this introduction. {EQUITI_DISCLOSURE}
        </li>
        <li>Complete the Equiti Portal form, verify your email, and submit the documents the portal requests. Follow the form in front of you if it differs from this page.</li>
        <li>
          When the account is approved, fund it only through the methods Equiti shows in the portal (the Seychelles site lists cards, e-wallets, some local options, bank transfer, Apple Pay, Google Pay and crypto wallets; availability depends on your country).
        </li>
        <li>
          Install MetaTrader 5 from a source Equiti indicates, and log in with the credentials they send you. If you are new to MT5, open a demo first and practise the order ticket, the stop, and the specification window.
        </li>
      </ol>
      <p>
        I will not open the account for you, log in as you, or accept your deposit in a personal account. If anyone claiming to represent the academy asks for those things, stop and contact me on the academy WhatsApp number published on equityfinacademy.com. A longer walkthrough is on the{" "}
        <Link href="/how-to-open-equiti-mt5-account">How to Open an Equiti MT5 Account</Link> page. Traders in Kuwait, Qatar, Oman and Bahrain can also read{" "}
        <Link href="/equiti-for-traders-kuwait-qatar-oman-bahrain">Equiti for traders in those countries</Link>.
      </p>

      <h2 id="checklist">What to check before you deposit</h2>
      <p>
        Use the same checklist I teach students to use on any firm, including this one: the legal name on the agreement; the regulator and licence (for this path, Seychelles FSA, SD064), confirmed on a register you opened yourself; how client money is described; the specification of the symbol you intend to trade; and how a withdrawal is requested, in Equiti’s own words, before the first deposit. The longer checklist is on the academy’s{" "}
        <Link href="/blog-forex-broker-due-diligence-uae">forex broker due-diligence page</Link>.
      </p>

      <h2 id="suitability">Who this may not suit</h2>
      <p>
        This path may not suit you if you need a UAE SCA contract specifically, if Equiti does not onboard your country, if you are not prepared to lose the money you deposit, or if you wanted a managed account. Equiti states that it is execution-only. A course fee at the academy, if you enrol, is separate from any broker balance.
      </p>

      <h2 id="faq">Frequently asked questions</h2>
      <FaqList items={faqs} />
      <p>
        For help reading a chart, a specification, or a risk size — not for operating your login — ask about a class on the <Link href="/contact">contact page</Link> or WhatsApp +971 55 904 7030.
      </p>
    </EquitiArticle>
  );
}
