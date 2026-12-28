"use client";

import { useEffect } from "react";

const CONTACT_SEND_TO = "AW-18655579562/Eu_BCLinpNQdEKqb1r9F";
const WHATSAPP_NUMBER = "971559047030";
const CALL_HREF = "tel:+971559047030";

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
}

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
    return href.includes("wa.me/971559047030") || href.includes("api.whatsapp.com");
  }
  return false;
}

function isCallHref(href) {
  return String(href || "").replace(/\s/g, "").toLowerCase() === CALL_HREF;
}

function isContactHref(href) {
  if (!href) return false;
  return isWhatsAppHref(href) || isCallHref(href);
}

function reportContactConversion() {
  try {
    ensureGtag();
    window.gtag("event", "conversion", {
      send_to: CONTACT_SEND_TO,
      value: 1.0,
      currency: "AED",
    });
  } catch {
    // The WhatsApp or call link has already been left alone.
  }
}

export default function GoogleAdsConversion() {
  useEffect(() => {
    function onClick(event) {
      const anchor = event.target && event.target.closest ? event.target.closest("a") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (!isContactHref(href)) return;
      reportContactConversion();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
