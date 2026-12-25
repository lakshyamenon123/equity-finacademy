import { whatsappHref } from "../lib/whatsapp";

export default function BookDemoWhatsApp({ message }) {
  return (
    <div className="cta-row book-demo-wa" style={{ margin: "18px 0 8px" }}>
      <a
        className="btn btn-primary"
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-label="Book your free demo on WhatsApp"
      >
        Book your free demo on WhatsApp
      </a>
    </div>
  );
}
