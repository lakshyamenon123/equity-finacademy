"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pageWhatsappHref } from "../lib/whatsapp";

export default function MobileCta() {
  const pathname = usePathname() || "/";
  return (
    <div className="mobile-cta" role="region" aria-label="WhatsApp, Google Meet, or call the academy">
      <a
        href={pageWhatsappHref(pathname)}
        className="mobile-cta-btn is-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp the academy about this page"
        data-wa-label="Mobile bar WhatsApp"
      >
        WhatsApp
      </a>
      <Link href="/book-meeting" className="mobile-cta-btn is-meet">
        Google Meet
      </Link>
      <a href="tel:+971559047030" className="mobile-cta-btn is-call" aria-label="Call +971 55 904 7030">
        Call
      </a>
    </div>
  );
}
