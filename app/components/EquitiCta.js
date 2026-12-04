import { EQUITI_DISCLOSURE, EQUITI_INDEPENDENCE, EQUITI_REFERRAL_URL } from "../lib/equiti";

export function EquitiLink({ children }) {
  return (
    <a href={EQUITI_REFERRAL_URL} target="_blank" rel="sponsored noopener noreferrer">
      {children}
    </a>
  );
}

export default function EquitiCta({
  label = "Open an Equiti account (Standard application via my introducing-broker link)",
}) {
  return (
    <div className="equiti-cta">
      <a className="btn btn-primary" href={EQUITI_REFERRAL_URL} target="_blank" rel="sponsored noopener noreferrer">
        {label}
      </a>
      <p className="equiti-disclosure">{EQUITI_DISCLOSURE}</p>
      <p className="equiti-note">{EQUITI_INDEPENDENCE}</p>
    </div>
  );
}
