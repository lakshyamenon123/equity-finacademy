import Link from "next/link";
import AuthorByline from "./AuthorByline";
import EquitiCluster from "./EquitiCluster";
import EquitiCta from "./EquitiCta";
import Footer from "./Footer";
import Header from "./Header";
import JsonLd from "./JsonLd";
import { EQUITI_DISCLOSURE, EQUITI_INDEPENDENCE } from "../lib/equiti";

export default function EquitiArticle({ path, eyebrow, headline, crumb, detail = "4 Dec 2026", schemas = [], children }) {
  return (
    <>
      {schemas.map((data) => (
        <JsonLd key={data["@type"] + (data.name || data.headline || "")} data={data} />
      ))}
      <Header />
      <main>
        <section className="tight">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <span className="current">{crumb || headline}</span>
            </nav>
            <article className="blog-article">
              <span className="eyebrow">{eyebrow}</span>
              <h1>{headline}</h1>
              <AuthorByline detail={detail} />
              <EquitiCta />
              {children}
              <EquitiCluster current={path} />
              <p>
                Teaching at Equity Fin Academy is a separate decision from any broker account. Ask about a class on the{" "}
                <Link href="/contact">contact page</Link>, book a <Link href="/free-demo">free demo</Link>, or read the{" "}
                <Link href="/blog-forex-broker-due-diligence-uae">forex broker due-diligence checklist</Link>. WhatsApp +971 55 904 7030.
              </p>
              <EquitiCta />
            </article>
          </div>
        </section>
      </main>
      <aside className="equiti-page-foot" aria-label="Equiti disclosure">
        <div className="container">
          <p>{EQUITI_DISCLOSURE}</p>
          <p>{EQUITI_INDEPENDENCE}</p>
        </div>
      </aside>
      <Footer />
    </>
  );
}
