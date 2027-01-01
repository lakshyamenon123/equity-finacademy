"use client";

import { useState } from "react";
import BookMeetingForm from "./BookMeetingForm";
import DemoEnquiry from "./DemoEnquiry";
import MentorTrust from "./MentorTrust";
import { MEET_NOTE } from "../lib/meetBooking";

export default function BookingSwitch({
  id = "booking-switch",
  defaultOffer = "meet",
  showTrust = true,
  initialFormat = "",
}) {
  const [offer, setOffer] = useState(defaultOffer === "demo" ? "demo" : "meet");

  return (
    <div className="booking-switch" id={id}>
      <div className="booking-tabs" role="tablist" aria-label="Booking options">
        <button
          type="button"
          role="tab"
          aria-selected={offer === "meet"}
          className={offer === "meet" ? "is-active" : ""}
          onClick={() => setOffer("meet")}
        >
          Book a 1-to-1 meeting with the mentor
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={offer === "demo"}
          className={offer === "demo" ? "is-active" : ""}
          onClick={() => setOffer("demo")}
        >
          Book a Free Demo Class
        </button>
      </div>
      {offer === "meet" ? (
        <>
          <h2>Book a 1-to-1 meeting with the mentor</h2>
          <p className="meet-note">{MEET_NOTE}</p>
          <BookMeetingForm id={`${id}-meet`} initialFormat={initialFormat} showNote={false} />
        </>
      ) : (
        <>
          <h2>Book a free demo class</h2>
          <p>Name, mobile, and a time. A private or group preference is optional.</p>
          <DemoEnquiry id={`${id}-demo`} />
        </>
      )}
      {showTrust ? <MentorTrust compact /> : null}
    </div>
  );
}
