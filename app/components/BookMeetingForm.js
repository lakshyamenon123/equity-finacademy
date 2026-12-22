"use client";

import { useEffect, useMemo, useState } from "react";
import { findUaeMobile } from "../lib/phone";
import { submitLead } from "../lib/leadOffers";
import {
  INTEREST_MEET,
  MEET_FORMATS,
  MEET_NOTE,
  MEET_SLOTS,
  dubaiDayOptions,
  formatLabel,
  googleCalendarHref,
  meetSummary,
  meetWhatsappHref,
  slotByValue,
} from "../lib/meetBooking";

function readQuery() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    format: params.get("format") || "",
    experience: params.get("experience") || "",
    goal: params.get("goal") || "",
  };
}

export default function BookMeetingForm({
  id = "book-meeting-form",
  initialFormat = "",
  initialExperience = "",
  initialGoal = "",
  showNote = true,
}) {
  const days = useMemo(() => dubaiDayOptions(7), []);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [format, setFormat] = useState(initialFormat === "in-person" ? "in-person" : "online");
  const [dayIso, setDayIso] = useState("");
  const [slot, setSlot] = useState("");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(null);
  const [experience, setExperience] = useState(initialExperience);
  const [goal, setGoal] = useState(initialGoal);

  useEffect(() => {
    const query = readQuery();
    if (query.format === "in-person" || query.format === "online") setFormat(query.format);
    if (query.experience) setExperience(query.experience);
    if (query.goal) setGoal(query.goal);
    if (!dayIso && days[0]) setDayIso(days[0].iso);
  }, [dayIso, days]);

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("");
    const phoneValue = findUaeMobile(phone);
    if (!phoneValue) {
      setStatus("Please enter a UAE mobile as +971 5… or 05….");
      return;
    }
    const day = days.find((item) => item.iso === dayIso);
    const chosenSlot = slotByValue(slot);
    if (!day || !chosenSlot) {
      setStatus("Please choose a preferred day and a Dubai time slot.");
      return;
    }
    const payload = {
      name: name.trim(),
      phone: phoneValue,
      time: chosenSlot.value,
      interest: INTEREST_MEET,
      message: meetSummary({
        format,
        dayLabel: day.longLabel,
        slotLabel: chosenSlot.label,
        email: email.trim(),
        topic: topic.trim(),
        experience,
        goal,
      }),
    };
    setPending(true);
    const result = await submitLead(payload);
    setPending(false);
    const confirm = {
      name: payload.name,
      dayLabel: day.longLabel,
      slotLabel: chosenSlot.label,
      format,
    };
    if (result.ok) {
      setDone({
        ...confirm,
        whatsapp: meetWhatsappHref(confirm),
        calendar: googleCalendarHref({ dayStamp: day.stamp, slot: chosenSlot.value, format }),
      });
      return;
    }
    setStatus(result.error || "The form could not be sent just now. Confirm the same details on WhatsApp.");
    setDone({
      ...confirm,
      whatsapp: meetWhatsappHref(confirm),
      calendar: googleCalendarHref({ dayStamp: day.stamp, slot: chosenSlot.value, format }),
      unsaved: true,
    });
  }

  if (done) {
    return (
      <div className="offer-success meet-confirm" role="status">
        <p>
          <strong>{done.unsaved ? "Please confirm on WhatsApp." : `Thank you, ${done.name}.`}</strong>{" "}
          {done.unsaved
            ? "The academy could not store the request just now."
            : "Your free 1-on-1 request is saved."}{" "}
          {formatLabel(done.format)} · {done.dayLabel} · {done.slotLabel}. Chat on WhatsApp and confirm genuine interest.
          Gopi Chandran then sends the Google Meet link himself on WhatsApp +971 55 904 7030. This website does not
          generate or display a Meet link.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href={done.whatsapp} target="_blank" rel="noopener noreferrer">
            Confirm on WhatsApp (+971 55 904 7030)
          </a>
          <a className="btn btn-outline" href={done.calendar} target="_blank" rel="noopener noreferrer">
            Add to Google Calendar
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="lead-form lead-form-compact meet-form" id={id} onSubmit={onSubmit}>
      {showNote ? <p className="meet-note">{MEET_NOTE}</p> : null}
      <fieldset className="meet-choice">
        <legend>Format</legend>
        <div className="meet-chip-row" role="radiogroup" aria-label="Meeting format">
          {MEET_FORMATS.map((item) => (
            <label key={item.value} className={`meet-chip${format === item.value ? " is-selected" : ""}`}>
              <input
                type="radio"
                name={`${id}-format`}
                value={item.value}
                checked={format === item.value}
                onChange={() => setFormat(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Name
        <input name="name" autoComplete="name" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label>
        WhatsApp / Mobile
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
      <fieldset className="meet-choice">
        <legend>Preferred day</legend>
        <div className="meet-chip-row" role="radiogroup" aria-label="Preferred day">
          {days.map((item) => (
            <label key={item.iso} className={`meet-chip${dayIso === item.iso ? " is-selected" : ""}`}>
              <input
                type="radio"
                name={`${id}-day`}
                value={item.iso}
                checked={dayIso === item.iso}
                onChange={() => setDayIso(item.iso)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="meet-choice">
        <legend>Preferred Dubai time</legend>
        <div className="meet-chip-row" role="radiogroup" aria-label="Preferred Dubai time">
          {MEET_SLOTS.map((item) => (
            <label key={item.value} className={`meet-chip${slot === item.value ? " is-selected" : ""}`}>
              <input
                type="radio"
                name={`${id}-slot`}
                value={item.value}
                checked={slot === item.value}
                onChange={() => setSlot(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Email (optional)
        <input name="email" type="email" autoComplete="email" maxLength={80} value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label>
        Topic (optional)
        <input name="topic" maxLength={80} value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="Gold, a first chart, fees…" />
      </label>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Book a Google Meet with Mentor"}
      </button>
      {status ? (
        <p className="lead-status" role="status">
          {status}
        </p>
      ) : null}
    </form>
  );
}
