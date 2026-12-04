import Link from "next/link";
import FaqList from "../components/FaqList";
import EquitiArticle from "../components/EquitiArticle";
import { EquitiLink } from "../components/EquitiCta";
import { pageMetadata } from "../lib/seo";
import { articleSchema, breadcrumbSchema, faqPageSchema, howToSchema } from "../lib/schema";
import { EQUITI_DISCLOSURE } from "../lib/equiti";

const path = "/how-to-open-equiti-mt5-account";
const headline = "How to Open an Equiti MT5 Account";
const description =
  "Step-by-step: open an Equiti Standard account through my IB link, complete the portal application, and log into MetaTrader 5. For UAE and GCC traders. Trading is risky.";

const steps = [
  {
    id: "step-1",
    name: "Use the introducing-broker link",
    text: "Open the introducing-broker link on this page so the Standard application is tied to this introduction. Do not start from a login page someone sent in a chat.",
  },
  {
    id: "step-2",
    name: "Complete the Equiti Portal application and email verification",
    text: "Complete the form in the Equiti Portal, verify your email, and submit the documents the portal requests. Follow the form in front of you if it differs from this page.",
  },
  {
    id: "step-3",
    name: "Wait for approval, then fund the account",
    text: "Wait until Equiti approves the account, then fund it only through the methods shown in the portal. The academy does not set the deposit and does not accept money into a personal wallet.",
  },
  {
    id: "step-4",
    name: "Install MT5 and log in with the credentials Equiti emails you",
    text: "Install MetaTrader 5 from a source Equiti indicates, then log in with the server, login, and password Equiti sends. Do not invent a server name.",
  },
  {
    id: "step-5",
    name: "Open a demo first if you have not traded this platform",
    text: "If you are new to MT5, open a demo and practise the order ticket, the stop, and the symbol specification before you fund a live login.",
  },
];

const faqs = [
  {
    q: "How long does approval take?",
    text: "Equiti’s pages read for this guide on 4 December 2026 did not publish one approval time that applies to every applicant. The portal shows the status. A message that promises same-day approval is not a fact you can rely on until Equiti says the account is approved.",
  },
  {
    q: "Can UAE residents use this link?",
    text: "A partner manager has confirmed to me that UAE residents may use this introducing-broker link. The link still opens a Seychelles application with Equiti Brokerage (Seychelles) Ltd, not the UAE SCA-licensed firm. Read the legal name on the agreement and check it on the regulator’s register yourself.",
  },
  {
    q: "What is the minimum deposit?",
    text: "For the Standard application this link opens, Equiti’s Seychelles accounts page listed a $30 minimum on 4 December 2026. Confirm the live figure in the portal before you fund. The academy does not set the deposit.",
  },
  {
    q: "How do I withdraw?",
    text: "Ask Equiti, before the first deposit, which screen or message requests a withdrawal and what they publish about timing. This page does not state a withdrawal time. Write down the answer Equiti gives you. The academy cannot request the withdrawal for you.",
  },
];

export const metadata = pageMetadata({
  title: "How to Open an Equiti MT5 Account (UAE and GCC) | Equity Fin Academy",
  description,
  keywords:
    "open equiti account, equiti MT5, how to open equiti MT5 account, equiti portal, equiti standard account, equiti login",
  path,
  type: "article",
});

export default function EquitiHowToPage() {
  return (
    <EquitiArticle
      path={path}
      eyebrow="ACCOUNT OPENING"
      headline={headline}
      crumb="Open an Equiti MT5 Account"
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
        howToSchema({ name: headline, description, path, steps }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Open an Equiti MT5 Account", path },
        ]),
      ]}
    >
      <h2>Disclosure</h2>
      <p>
        {EQUITI_DISCLOSURE} Equity Fin Academy teaches forex in Dubai. It is not Equiti, it does not hold your money, and it will not ask for your trading password. The button on this page is the only starting URL I recommend for this introduction.
      </p>

      <h2>What you will open</h2>
      <p>
        The link opens a <strong>Standard</strong> account application with <strong>Equiti Brokerage (Seychelles) Ltd</strong> (Equiti Brokerage (Seychelles) Limited). On 4 December 2026 the referral URL redirected to Equiti’s Seychelles client portal at portal.equiticlients.com/sc/register/, with the account type pre-set to Standard. That firm is named on Equiti’s Seychelles legal pages as registration 8428558-1, First Floor, Marina House, Eden Island, Republic of Seychelles, authorised by the Seychelles FSA under licence SD064 as a Securities Dealers Broker. Equiti describes it as execution-only. It does not provide investment advice.
      </p>
      <p>
        This is not the same contract as Equiti Securities Currencies Brokers LLC, the group firm licensed in the UAE. If you need to see the two names side by side, read{" "}
        <Link href="/equiti-uae-sca-vs-seychelles-account">which Equiti entity you are opening</Link>. The wider review, including the account figures dated 4 December 2026, is the{" "}
        <Link href="/equiti-review-uae-gcc">Equiti review for UAE and GCC traders</Link>.
      </p>
      <p>
        Equiti’s Seychelles legal pages state that the offer is not intended for people in the United States, Belgium, Canada or Japan, or where that business would be unlawful. If you live in one of those places, do not use this link. Elsewhere, including the UAE, Kuwait, Qatar, Oman and Bahrain, Equiti’s own onboarding decides whether an application is accepted. This page cannot accept it for you.
      </p>

      <h2>What to prepare</h2>
      <p>
        Have a government identity document and a proof of address ready, and be ready to answer whatever else the current form asks. Equiti’s published opening sequence is: complete the application in the Equiti Portal, verify your email and profile, deposit, then trade. The form you see is the one that counts. If a field on this page and a field in the portal disagree, follow the portal.
      </p>
      <p>
        Do not send those documents to the academy, and do not send them to a person who offers to “complete the form for you”. You type them into Equiti’s own portal.
      </p>

      <h2 id="step-1">Step 1 — Use the introducing-broker link</h2>
      <p>
        Open the <EquitiLink>introducing-broker link</EquitiLink> from the button on this page. That is how the application is tied to this introduction. {EQUITI_DISCLOSURE}
      </p>
      <p>
        People also search for an Equiti login. This page is not a login, and it does not imitate one. After Equiti approves the account, sign in only at the client portal address Equiti emails you. The Seychelles portal host named in the redirect on 4 December 2026 was portal.equiticlients.com. A login link in a chat, or a page that asks for your password before you have an account, is a reason to stop.
      </p>

      <h2 id="step-2">Step 2 — Complete the Equiti Portal application and email verification</h2>
      <p>
        Fill in the portal form yourself. Verify the email address Equiti asks you to verify. Submit the documents the screen requests. Equiti’s Seychelles site listed support, as of 4 December 2026, at support.sey@equiti.com and WhatsApp +248 4671934. Confirm those contacts on Equiti’s own site if you need them, because they can change. The academy’s number, +971 55 904 7030, is for classes. It is not Equiti’s support desk.
      </p>

      <h2 id="step-3">Step 3 — Wait for approval, then fund the account</h2>
      <p>
        Wait for Equiti to approve the account. Then fund it only with a method the portal shows for your country. On 4 December 2026 the Seychelles site listed cards, e-wallets, some local options, bank transfer, Apple Pay, Google Pay and crypto wallets, and said availability depends on the country. This page does not name a local rail such as a national debit scheme, because those were not confirmed country by country. If a method is missing, the answer is Equiti’s portal, not a transfer to a personal account.
      </p>
      <p>
        For the Standard application, Equiti’s Seychelles accounts page listed a $30 minimum on 4 December 2026, with average spreads of 1.4 pips and $0 commission on that page, and MT4 plus MT5. Confirm the live label and the live minimum when you apply. Other account types on the same page had different minima. My link opens the Standard application. It does not switch you to Premier or Classic by itself.
      </p>
      <p>
        Equiti also lists a welcome bonus on that accounts page. I am not recommending it. If the portal offers one, read the terms before you accept it. Bonus credit is often not withdrawable and can change other conditions, such as leverage, while it is active.
      </p>

      <h2 id="step-4">Step 4 — Install MT5 and log in with the credentials Equiti emails you</h2>
      <p>
        Install MetaTrader 5 from a source Equiti indicates, or from the official desktop site and the official app stores. Do not install a platform file that arrived in a chat. Equiti’s email should give you a server name, a login, and a password. Type those in. Do not guess a server, and do not reuse a password from another broker.
      </p>
      <p>
        The Seychelles accounts page, read on 4 December 2026, listed MetaTrader 5 on the Standard and Classic accounts, and also MT4 on the mid-tier account. TradingView was listed with Premier. What you actually receive depends on the account Equiti opens. The platform login is not the same thing as the portal login.
      </p>

      <h2 id="step-5">Step 5 — Open a demo first if you have not traded this platform</h2>
      <p>
        If you have not used MT5, open a demo before you rely on a live ticket. Practise three things: the order ticket, placing a stop, and opening the symbol specification. A demo will not feel like a live fill, and a green demo week is not a reason to increase size. The academy’s note on that difference, written for class practical sessions, is{" "}
        <Link href="/blog-demo-vs-live-mt5-uae">demo versus live on MT5</Link>. The install sequence used in class, which names StarTrader because that is the broker those sessions use, is{" "}
        <Link href="/blog-start-forex-trading-uae-mt5">how to start forex trading in the UAE with MT5</Link>.
      </p>
      <p>
        When you do trade, open the specification for the symbol. For gold, the dated XAUUSD figures are on{" "}
        <Link href="/equiti-gold-trading-kuwait-gcc">trading gold with Equiti on MT5</Link>. Write down the contract size, the spread you see, the swap, and the leverage on your account. The sales page is not the ticket.
      </p>

      <h2>What I will never ask you for</h2>
      <p>
        I will not ask for your trading password, remote access to your computer, or a deposit into a personal wallet, a personal card, or a crypto address that is mine. I will not log in as you, and I will not open the account for you. If anyone claiming to represent Equity Fin Academy asks for those things, stop and message the academy WhatsApp number published on equityfinacademy.com, +971 55 904 7030.
      </p>
      <p>
        Academy classes currently use StarTrader, an SCA-regulated broker, for practical sessions. Equiti is an additional introducing-broker option. The course fee, if you enrol, and the broker balance are separate. A checklist that applies to either firm is on the{" "}
        <Link href="/blog-forex-broker-due-diligence-uae">forex broker due-diligence page</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
    </EquitiArticle>
  );
}
