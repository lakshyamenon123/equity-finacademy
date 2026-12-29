"use client";

import { useEffect } from "react";

const WHATSAPP_NUMBER = "971559047030";

function digits(value) {
  return String(value || "").replace(/\D/g, "");
}

function isWhatsAppHref(href) {
  try {
    const url = new URL(href, window.location.origin);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "wa.me") {
      return digits(url.pathname).includes(WHATSAPP_NUMBER);
    }
    if (host === "api.whatsapp.com") {
      const phone = digits(url.searchParams.get("phone"));
      return !phone || phone.includes(WHATSAPP_NUMBER);
    }
  } catch {
    return href.includes("wa.me/") || href.includes("api.whatsapp.com");
  }
  return false;
}

function reportClick(path) {
  const body = JSON.stringify({ path });
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/wa-clicks", blob)) return;
    }
  } catch {
    // Fall through to fetch. The WhatsApp link has already been left alone.
  }
  fetch("/api/wa-clicks", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export default function WhatsAppClickTracker() {
  useEffect(() => {
    function onClick(event) {
      const anchor = event.target && event.target.closest ? event.target.closest("a") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (!isWhatsAppHref(href)) return;
      const path = window.location && window.location.pathname ? window.location.pathname : "/";
      reportClick(path);
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
