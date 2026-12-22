import Image from "next/image";
import Link from "next/link";

export default function MentorTrust({ compact = false }) {
  return (
    <aside className={`mentor-trust${compact ? " is-compact" : ""}`} aria-label="Mentor and course facts">
      <div className="mentor-trust-photo">
        <Image
          src="/mentor.jpg"
          alt="Gopi Chandran, forex mentor at Equity Fin Academy in Dubai"
          width={compact ? 72 : 96}
          height={compact ? 72 : 96}
        />
      </div>
      <div className="mentor-trust-copy">
        <p className="mentor-trust-name">
          <Link href="/gopi-chandran">Gopi Chandran</Link>
        </p>
        <p>Private one-to-one mentorship · Dubai, UAE or online</p>
        <p>Free demo class. Meet link sent by Gopi on WhatsApp after a chat.</p>
        <p>Courses starting from AED 2,000</p>
      </div>
    </aside>
  );
}
