import Link from "next/link";
import { EQUITI_PAGES } from "../lib/equiti";

export default function EquitiCluster({ current }) {
  const pages = EQUITI_PAGES.filter((page) => page.href !== current);
  return (
    <nav className="equiti-cluster" aria-label="Equiti guides">
      <h2>Related Equiti guides</h2>
      <ul className="guide-list">
        {pages.map((page) => (
          <li key={page.href}>
            <Link href={page.href}>{page.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
