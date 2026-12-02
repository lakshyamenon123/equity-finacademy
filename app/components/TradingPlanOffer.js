"use client";

import Link from "next/link";
import ShortLeadForm from "./ShortLeadForm";
import { INTEREST_TRADING_PLAN } from "../lib/leadOffers";

export default function TradingPlanOffer({ id = "trading-plan-form" }) {
  return (
    <ShortLeadForm
      id={id}
      interest={INTEREST_TRADING_PLAN}
      options={["Private one-to-one", "Small group", "Just the plan for now"]}
      optionLabel="Interested in classes? (optional)"
      submitLabel="Get the one-page plan"
      successText="Thank you. Your plan is ready."
    >
      <div>
        <p>
          <strong>Thank you. Your plan is ready.</strong> Open it, fill it in, and print it or save it as a PDF.
        </p>
        <p>
          <Link href="/free-trading-plan/print" className="btn btn-outline">
            Open the one-page plan
          </Link>
        </p>
      </div>
    </ShortLeadForm>
  );
}
