"use client";

import { useEffect, useState } from "react";
import ShortLeadForm from "./ShortLeadForm";
import { COURSE_CHOICES, readCourseChoice } from "../lib/courseChoice";

export default function ContactCourseForm(props) {
  const [course, setCourse] = useState("");

  useEffect(() => {
    const picked = readCourseChoice();
    if (!picked) return;
    setCourse(picked);
    if (window.location.hash && window.location.hash !== "#enquiry") {
      document.getElementById("enquiry")?.scrollIntoView({ block: "nearest" });
    }
  }, []);

  return <ShortLeadForm {...props} course={course} onCourseChange={setCourse} courseOptions={COURSE_CHOICES} />;
}
