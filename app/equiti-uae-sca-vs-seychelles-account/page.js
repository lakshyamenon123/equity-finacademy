import Link from "next/link";
import FaqList from "../components/FaqList";
import EquitiArticle from "../components/EquitiArticle";
import { EquitiLink } from "../components/EquitiCta";
import { pageMetadata } from "../lib/seo";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "../lib/schema";
import { EQUITI_DISCLOSURE } from "../lib/equiti";

const path = "/equiti-uae-sca-vs-seychelles-account";
const headline = "Equiti in the UAE: Which Entity Are You Opening?";
const description =
  "Equiti has a UAE SCA/CMA-licensed firm and a Seychelles FSA-licensed firm. This page explains which account my introducing-broker link opens, and what to verify.";

const faqs = [
  {
    q: "Does the link on Equity Fin Academy open the UAE SCA firm?",
    text: "No. The introducing-broker link opens a Standard application with Equiti Brokerage (Seychelles) Ltd, on the Seychelles client portal. Equiti Securities Currencies Brokers LLC is a different legal entity with its own UAE site and its own terms.",
  },
  {
    q: "Is Equiti regulated in the UAE at all?",
    text: "Equiti Group has a UAE-licensed firm, Equiti Securities Currencies Brokers LLC, licensed by the Securities and Commodities Authority, also referred to as the Capital Market Authority. That licence belongs to that firm. It does not automatically attach to a Seychelles application.",
  },
  {
    q: "A partner manager said UAE residents may use this link. Is that enough?",
    text: "It is what I was told, and I am passing it on as that: a confirmation from a partner manager, not a legal opinion. You should still read the legal name on your agreement and look that name up on the regulator’s register yourself.",
  },
  {
    q: "Where do I check the Seychelles licence?",
    text: "The firm named on Equiti’s Seychelles legal pages is Equiti Brokerage (Seychelles) Limited, registration 8428558-1, authorised by the Seychelles FSA under licence SD064 as a Securities Dealers Broker. Open the regulator’s public register yourself and search that name. Do not rely on a screenshot someone sent you.",
  },
];

export const metadata = pageMetadata({
  title: "Equiti in the UAE: the SCA Firm vs the Seychelles Referral Account",
  description,
  keywords:
    "equiti broker UAE, Equiti SCA UAE, Equiti Securities Currencies Brokers LLC, Equiti Seychelles, Equiti FSA SD064, Equiti Brokerage (Seychelles) Limited",
  path,
  type: "article",
});

export default function EquitiEntityPage() {
  return (
    <EquitiArticle
      path={path}
      eyebrow="WHICH ENTITY"
      headline={headline}
      crumb="Equiti UAE vs Seychelles"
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
          { name: "Equiti UAE vs Seychelles", path },
        ]),
      ]}
    >
      <h2>Disclosure</h2>
      <p>
        {EQUITI_DISCLOSURE} Equity Fin Academy is a forex training academy in Dubai. It is independent of Equiti. This page is here so the legal name is clear before anyone uses the link. It is not investment advice, and Equiti’s Seychelles firm states that it is execution-only.
      </p>

      <h2>Equiti is a group, not one licence</h2>
      <p>
        The logo is shared. The contract is not. Equiti Group includes more than one licensed firm. The firm you fund is the name on the application and on the agreement, not the name in an advertisement. A listing for one firm does not regulate a different firm, and it does not mean a trade will be profitable or that a withdrawal will be instant.
      </p>
      <p>
        If you only wanted a short review of platforms and pricing, that is the{" "}
        <Link href="/equiti-review-uae-gcc">Equiti review for UAE and GCC traders</Link>. This page stays on the two entities.
      </p>

      <h2>Equiti Securities Currencies Brokers LLC (UAE)</h2>
      <p>
        Equiti Securities Currencies Brokers LLC is the group firm licensed in the UAE by the Securities and Commodities Authority, also referred to as the Capital Market Authority. It has its own site and its own terms. People searching for an Equiti broker in the UAE will often land on that firm’s pages, and on explainers of the UAE licence. Those pages describe that entity.
      </p>
      <p>
        I am not opening that UAE application with the link on this site. I am not quoting its minimum deposit or its spreads, because the UAE site and the Seychelles site do not use the same figures, and this page should not mix them. If a UAE SCA contract is the contract you want, read that firm’s own application and its own agreement. Do not assume this referral link takes you there.
      </p>

      <h2>Equiti Brokerage (Seychelles) Limited (FSA SD064)</h2>
      <p>
        The firm named on Equiti’s Seychelles legal pages, read on 4 December 2026, is Equiti Brokerage (Seychelles) Limited. The registration number published there is 8428558-1. The address published there is First Floor, Marina House, Eden Island, Republic of Seychelles. The Seychelles Financial Services Authority authorises it under licence SD064 as a Securities Dealers Broker. Equiti describes that firm as an execution-only, mark-to-market STP broker. It does not provide investment advice.
      </p>
      <p>
        The same legal pages state that the offer is not intended for people in the United States, Belgium, Canada or Japan, or where that business would be unlawful. If you live in one of those places, do not use this link.
      </p>
      <p>
        A Seychelles contract is not a UAE SCA contract with a different logo. Leverage, client-money wording, and what a complaint can be taken to can differ. Read the agreement, including how a withdrawal is requested, before you fund. The account types and the XAUUSD figures I am willing to quote, all dated 4 December 2026, stay on the{" "}
        <Link href="/equiti-review-uae-gcc">review</Link> and the{" "}
        <Link href="/equiti-gold-trading-kuwait-gcc">gold page</Link>.
      </p>

      <h2>What my link does</h2>
      <p>
        On 4 December 2026 a request to the introducing-broker link redirected to Equiti’s Seychelles client portal: portal.equiticlients.com/sc/register/. The path is the Seychelles portal, not the UAE site. The form was pre-set to a Standard account. The affiliate id visible on that URL is not something you need to type. Using the button is what ties the application to this introduction.
      </p>
      <p>
        <EquitiLink>Open an Equiti account</EquitiLink> only after you have read the name of the firm. {EQUITI_DISCLOSURE} The step-by-step, including what I will not ask you for, is{" "}
        <Link href="/how-to-open-equiti-mt5-account">how to open an Equiti MT5 account</Link>.
      </p>

      <h2>What a UAE resident should still verify</h2>
      <p>
        A partner manager has confirmed to me that UAE residents may use this link. I am telling you that because hiding it would be less honest, not because it replaces your own check. You should still read the agreement. You should still confirm which legal entity would hold the money. If you need a view on whether that entity may serve your situation, ask a lawyer. This page does not give that legal opinion.
      </p>
      <p>
        Academy classes currently use StarTrader, an SCA-regulated broker, on MetaTrader 5. Equiti is offered here as an introducing-broker option. The course and the broker deposit are separate. The same checklist I ask students to use on StarTrader applies here: legal name, register, client-money wording, specification, and withdrawal path. It is written out on the{" "}
        <Link href="/blog-forex-broker-due-diligence-uae">forex broker due-diligence page</Link>.
      </p>

      <h2>How to confirm the legal name</h2>
      <p>Do this before you deposit, on pages you opened yourself:</p>
      <ol className="guide-list">
        <li>Copy the legal name from the application or the agreement, not from a logo and not from this article.</li>
        <li>For this referral path, compare it with Equiti Brokerage (Seychelles) Limited and with licence SD064 on Equiti’s own Seychelles legal page.</li>
        <li>Open the Seychelles FSA public register and search the name you copied. Read the activity the listing describes.</li>
        <li>If you expected Equiti Securities Currencies Brokers LLC, and that is not the name on the form, stop. You are looking at a different contract.</li>
        <li>Ask Equiti, in writing, how a withdrawal is requested, and keep the reply with the legal name.</li>
      </ol>
      <p>
        A match on a register is a fact about the firm. It is not a forecast. A missing match is a reason to pause. Do not fill the gap with a screenshot.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
    </EquitiArticle>
  );
}
