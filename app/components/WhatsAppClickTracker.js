"use client";

import { useEffect } from "react";

const WHATSAPP_HOST = "wa.me/971559047030";

function clickLabel(anchor) {
  const named = anchor.getAttribute("data-wa-label") || anchor.getAttribute("aria-label") || "";
  return (named || anchor.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120);
}

function reportClick(path, label) {
  const body = JSON.stringify({ path, ...(label ? { label } : {}) });
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/whatsapp-click", blob)) return;
    }
  } catch {
    // Fall through to fetch. The WhatsApp link has already been left alone.
  }
  fetch("/api/whatsapp-click", {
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
      if (!href.includes(WHATSAPP_HOST)) return;
      const path = window.location && window.location.pathname ? window.location.pathname : "/";
      reportClick(path, clickLabel(anchor));
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
