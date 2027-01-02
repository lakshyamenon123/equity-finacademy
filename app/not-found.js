import Header from "./components/Header";
import Footer from "./components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Equity Fin Academy | Dubai, UAE",
  description: "Forex training academy in Dubai, UAE. Continue from the home page, the class notes, or contact.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="tight">
          <div className="container prose-block">
            <h1>Continue from a published page.</h1>
            <p>
              Equity Fin Academy teaches forex in Dubai, UAE, and online across the UAE. Use the links below to open a
              course page, a class note, or the contact form.
            </p>
            <p>
              Start at the <Link href="/">home page</Link>, read the <Link href="/blog">class notes</Link>, or send a message from{" "}
              <Link href="/contact">contact</Link>. WhatsApp is +971 55 904 7030.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
