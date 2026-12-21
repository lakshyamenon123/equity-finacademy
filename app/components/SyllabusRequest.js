"use client";

import { useState } from "react";
import { findUaeMobile } from "../lib/phone";
import { submitLead } from "../lib/leadOffers";
import { INTEREST_SYLLABUS, syllabusWhatsappHref } from "../lib/meetBooking";
import { openLeadWhatsApp } from "../lib/whatsapp";

export default function SyllabusRequest({ id = "syllabus-request" }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [href, setHref] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("");
    const phoneValue = findUaeMobile(phone);
    if (!name.trim()) {
      setStatus("Please enter your name.");
      return;
    }
    if (!phoneValue) {
      setStatus("Please enter a UAE mobile as +971 5… or 05….");
      return;
    }
    const nextHref = syllabusWhatsappHref(name.trim());
    setPending(true);
    const result = await submitLead({
      name: name.trim(),
      phone: phoneValue,
      interest: INTEREST_SYLLABUS,
      message: "Syllabus Request. Fees from AED 2,000.",
    });
    setPending(false);
    setHref(nextHref);
    if (result.ok) {
      setStatus("Your syllabus request is saved. WhatsApp will open with the request.");
      openLeadWhatsApp(nextHref);
      return;
    }
    setStatus(result.error || "Send the same request on WhatsApp.");
  }

  return (
    <section className="tight">
      <div className="container">
        <div className="syllabus-card">
          <div>
            <span className="eyebrow">COURSE SYLLABUS</span>
            <h2>Get the Full Course Syllabus on WhatsApp</h2>
            <p>Name and WhatsApp number. The academy sends the two tracks and fees from AED 2,000.</p>
          </div>
          <form className="lead-form lead-form-compact" id={id} onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label>
              WhatsApp number
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={40}
                placeholder="+971 5… or 05…"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
            <button className="btn btn-primary" type="submit" disabled={pending}>
              {pending ? "Saving…" : "Get the Full Course Syllabus on WhatsApp"}
            </button>
            {status ? (
              <p className="lead-status" role="status">
                {status}
              </p>
            ) : null}
            {href ? (
              <a className="btn btn-outline" href={href} target="_blank" rel="noopener noreferrer">
                Open WhatsApp
              </a>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
