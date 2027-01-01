"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { meetPageHref, pathWhatsappHref } from "../lib/meetBooking";

const QUESTIONS = [
  {
    key: "experience",
    title: "Experience level",
    options: ["Complete beginner", "Trading part-time", "Experienced trader refining strategy"],
  },
  {
    key: "format",
    title: "Preferred format",
    options: ["Private 1-on-1 in Dubai", "Private 1-on-1 online", "Small group"],
  },
  {
    key: "goal",
    title: "Goal",
    options: ["Build a structured trading plan", "Master gold & forex execution", "Transition to disciplined live trading"],
  },
];

function recommendation(answers) {
  const format = answers.format || "";
  const meetFormat = format === "Private 1-on-1 in Dubai" ? "in-person" : "online";
  if (answers.experience === "Complete beginner") {
    return {
      title: "Start with Basic to Intermediate, then a private hour if you want your own chart.",
      body: `A free 1-to-1 meeting with Gopi Chandran is the first step. Training starts from AED 2,000. ${format || "Private or group"} can be confirmed in that meeting.`,
      meetFormat,
    };
  }
  if (answers.experience === "Experienced trader refining strategy") {
    return {
      title: "Advanced Institutional Strategies, taught privately or in a small group.",
      body: "Use the free 1-to-1 meeting with the mentor to review the chart you already trade. Training starts from AED 2,000.",
      meetFormat,
    };
  }
  return {
    title: "A structured plan, then live practice on MetaTrader 5.",
    body: `${format || "Private one-to-one or a small group"} fits a working week in Dubai, UAE, or online. Training starts from AED 2,000.`,
    meetFormat,
  };
}

export default function TradingPathGuide() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ experience: "", format: "", goal: "" });
  const done = step >= QUESTIONS.length;
  const rec = useMemo(() => (done ? recommendation(answers) : null), [answers, done]);

  function choose(value) {
    const key = QUESTIONS[step].key;
    setAnswers((current) => ({ ...current, [key]: value }));
    setStep((current) => current + 1);
  }

  return (
    <section className="tight path-guide-section">
      <div className="container">
        <div className="path-guide">
          <span className="eyebrow">FIND YOUR TRADING PATH</span>
          <h2>Find your ideal mentorship path in 20 seconds</h2>
          <p>Three questions. A private recommendation. Courses starting from AED 2,000.</p>
          {!done ? (
            <div>
              <p className="path-step">
                Question {step + 1} of 3 · {QUESTIONS[step].title}
              </p>
              <div className="path-options">
                {QUESTIONS[step].options.map((option) => (
                  <button key={option} type="button" className="path-option" onClick={() => choose(option)}>
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="path-result">
              <h3>{rec.title}</h3>
              <p>{rec.body}</p>
              <p className="path-answers">
                {answers.experience} · {answers.format} · {answers.goal}
              </p>
              <div className="cta-row">
                <Link
                  href={meetPageHref({
                    format: rec.meetFormat,
                    experience: answers.experience,
                    goal: answers.goal,
                  })}
                  className="btn btn-primary"
                >
                  Book a 1-to-1 meeting with the mentor
                </Link>
                <a
                  className="btn btn-outline"
                  href={pathWhatsappHref(answers)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-label="Get Syllabus on WhatsApp"
                >
                  Get Syllabus on WhatsApp
                </a>
              </div>
              <button type="button" className="path-reset" onClick={() => { setAnswers({ experience: "", format: "", goal: "" }); setStep(0); }}>
                Start again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
