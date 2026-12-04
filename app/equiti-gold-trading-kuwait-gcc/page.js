import Link from "next/link";
import FaqList from "../components/FaqList";
import EquitiArticle from "../components/EquitiArticle";
import { pageMetadata } from "../lib/seo";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "../lib/schema";
import { EQUITI_DISCLOSURE } from "../lib/equiti";

const path = "/equiti-gold-trading-kuwait-gcc";
const headline = "Trading Gold (XAUUSD) with Equiti on MT5 — for Kuwait and the GCC";
const description =
  "How gold CFDs on Equiti’s MT5 work for traders in Kuwait, Qatar, Oman, Bahrain and the UAE: contract size, typical spread, and what to check before you trade. High risk of loss.";

const faqs = [
  {
    q: "Is Equiti the best broker for gold trading in Kuwait?",
    text: "This page does not rank brokers. It describes the XAUUSD contract Equiti published for its Seychelles firm on 4 December 2026, and what to read in MT5 before you trade. A search for a gold broker in Kuwait still needs the legal name, the licence, and the live specification.",
  },
  {
    q: "Do I own gold if I trade XAUUSD?",
    text: "No. On this contract you are trading a leveraged CFD on the gold price. You do not take delivery of the metal. Equiti’s commodities table, read on 4 December 2026, listed XAUUSD as a rolling CFD.",
  },
  {
    q: "What does 0.01 lot of XAUUSD mean in dollars?",
    text: "On the 4 December 2026 specification, 1.0 lot was 100 troy ounces and profit or loss was USD 100 per $1 move in gold, per lot. A 0.01 lot is one hundredth of that, about USD 1 per $1 move, before spread, swap, and any commission. Confirm the contract size in your MT5 specification.",
  },
  {
    q: "Which Equiti firm is this gold account with?",
    text: "The introducing-broker link opens an account with Equiti Brokerage (Seychelles) Ltd, Seychelles FSA licence SD064. It is not automatically Equiti’s UAE SCA-licensed firm. Equity Fin Academy is independent of Equiti.",
  },
];

export const metadata = pageMetadata({
  title: "Equiti for Gold Trading in Kuwait and the GCC (XAUUSD on MT5)",
  description,
  keywords:
    "trade gold MT5, XAUUSD broker, gold trading account, gold trading Kuwait, equiti gold, XAUUSD GCC, equiti MT5 gold",
  path,
  type: "article",
});

export default function EquitiGoldPage() {
  return (
    <EquitiArticle
      path={path}
      eyebrow="GOLD ON MT5"
      headline={headline}
      crumb="Equiti Gold Trading"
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
          { name: "Equiti Gold Trading", path },
        ]),
      ]}
    >
      <h2>Disclosure</h2>
      <p>
        {EQUITI_DISCLOSURE} I teach forex at Equity Fin Academy in Dubai. The academy is not Equiti and does not hold your trading balance. If you are searching for a broker for gold trading in Kuwait, this page is how Equiti’s published XAUUSD contract actually works. It is not a ranking, and it is not a forecast of the gold price.
      </p>

      <h2>Why gold comes up so often for GCC traders</h2>
      <p>
        Traders in Kuwait, Qatar, Oman, Bahrain and the UAE often already have XAUUSD on the screen. The symbol is the gold price in US dollars. It is not a pair of two currencies in the way EUR/USD is, but on MetaTrader 5 it is still a symbol with a bid, an ask, and a candle. London and New York hours are when many gold tickets are active, and those hours overlap the afternoon and evening on Gulf clocks. That is a fact about the session. It is not a view on whether the next candle will rise.
      </p>
      <p>
        You do not own the metal when you trade this contract. You are trading a leveraged CFD on the price. Leverage reduces the cash you must post and magnifies a loss. A class at the academy can show you how to read the specification. It cannot make the loss smaller than the size you chose. The course note on how a Dubai class treats gold, which is separate from this broker page, is{" "}
        <Link href="/blog-gold-xauusd-course-dubai">the gold (XAUUSD) course page</Link>.
      </p>

      <h2>Equiti’s XAUUSD contract, in plain numbers</h2>
      <p>
        On 4 December 2026, Equiti’s Seychelles commodities table gave these typical figures for rolling XAUUSD during London and New York hours. Equiti says the figures can change, and live conditions can differ. Re-check them in the MT5 specification on the day you trade. Do not treat this list as a live quote.
      </p>
      <ul className="guide-list">
        <li>Typical spread: 0.28</li>
        <li>Fixed margin: 0.20%</li>
        <li>Contract size: 100 troy ounces per 1.0 lot</li>
        <li>Profit or loss: USD 100 per $1 move in gold, per lot</li>
        <li>Minimum trade size: 0.01 lot (1 ounce, on that specification)</li>
        <li>The table listed this product as commission-free</li>
      </ul>
      <p>
        Trading hours were published in GMT on that page. Open the specification rather than memorising a clock from an article. The same caution applies to the spread: 0.28 was a typical figure for those sessions, not a promise of the spread you will see at a news release or over a weekend.
      </p>
      <p>
        The account behind the introducing-broker link is a Standard application with Equiti Brokerage (Seychelles) Ltd, Seychelles FSA licence SD064. Account-level pricing, including the average spreads Equiti published for Classic, Standard and Premier on 4 December 2026, is in the{" "}
        <Link href="/equiti-review-uae-gcc">Equiti review</Link>. Those account spreads and this XAUUSD typical spread are different lines. Read both, then read the ticket.
      </p>

      <h2>Position size: what 0.01 lot means in dollars</h2>
      <p>
        On that specification, 1.0 lot is 100 troy ounces, and a $1 move in gold is about USD 100 of profit or loss per lot, before costs. A 0.01 lot is one hundredth of a lot. The minimum size on the table was 0.01 lot, described as 1 ounce. A 0.01 lot is therefore about USD 1 per $1 move, before spread, swap, and any commission.
      </p>
      <p>
        That is arithmetic from the published contract size. It is not a suggestion to trade 0.01, and it is not a limit on what you can lose. If gold moves $20 against the position, the price move on 0.01 lot is about $20 before those costs, and on 1.0 lot it is about $2,000 before those costs. Margin is separate. The table listed a fixed margin of 0.20%. Your account leverage can change how much cash is set aside, and Equiti warns that leverage can be reduced around market close and major news. Write the leverage on your account down. A published maximum, including the 1:2000 figure on the accounts page, is not a target size.
      </p>

      <h2>Costs beyond the spread</h2>
      <p>
        The spread is the first cost you see. It is not the only one. Overnight financing, often called swap, is charged or credited if you hold past the firm’s rollover. Long and short can differ. The specification in MT5 is where that number sits for your symbol. A weekend or a Wednesday triple-swap, if your firm uses one, will not be on this page, because I am not going to guess it.
      </p>
      <p>
        Commission depends on the account. The Standard application this link opens was listed on 4 December 2026 with $0 commission and average spreads of 1.4 pips. Premier was listed with spreads from 0.0 pips and US$3.50 per lot per side. The XAUUSD table itself was marked commission-free for that product. Confirm which of those lines applies to the account you actually open. They can change.
      </p>
      <p>
        I am not describing a swap-free or Islamic account. Those terms were not verified for this guide. If the portal offers that option, read Equiti’s current conditions before you rely on them. The same applies to any bonus the portal shows. I am not recommending a bonus. Bonus credit is often not withdrawable and can change leverage while it is active.
      </p>

      <h2>How to open the account and add XAUUSD on MT5</h2>
      <p>
        Open the account with the button on this page, then follow{" "}
        <Link href="/how-to-open-equiti-mt5-account">how to open an Equiti MT5 account</Link>. After Equiti emails the server, login, and password, install MetaTrader 5 from a source they indicate. In Market Watch, find XAUUSD and open its specification. Write four lines before you place a ticket: contract size, the spread you actually see, the swap for long and short, and the leverage on the account.
      </p>
      <p>
        If you have not used the order ticket, use a demo first. The fields a class will point at are described in{" "}
        <Link href="/blog-mt5-order-ticket-dubai">the MT5 order ticket</Link>. Nobody in a lesson needs your password.
      </p>

      <h2>A due-diligence reminder</h2>
      <p>
        This is not a claim that Equiti is the best broker in Kuwait, or in Qatar, Oman, Bahrain, or the UAE. Those searches are crowded with lists that do not show the contract. The useful check is the same one I teach for any firm: the legal name on the agreement, the regulator and licence confirmed on a register you opened yourself, how client money is described, the specification of XAUUSD, and how a withdrawal is requested, in Equiti’s own words, before the first deposit. The longer checklist is the{" "}
        <Link href="/blog-forex-broker-due-diligence-uae">forex broker due-diligence page</Link>.
      </p>
      <p>
        For this link the firm is Equiti Brokerage (Seychelles) Limited, Seychelles FSA licence SD064. Country notes that do not invent a local licence are on{" "}
        <Link href="/equiti-for-traders-kuwait-qatar-oman-bahrain">Equiti for traders in Kuwait, Qatar, Oman and Bahrain</Link>. Class practical sessions at the academy still use StarTrader. A course fee and this broker balance are separate decisions.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
    </EquitiArticle>
  );
}
