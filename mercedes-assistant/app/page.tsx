import Link from "next/link";
import { ChatPanel } from "@/components/ChatPanel";
import { Highlights } from "@/components/Highlights";

export default function Home() {
  return (
    <div className="page">
      <main>
        <section className="hero">
          <div className="hero__content">
            <p className="hero__eyebrow">Mercedes-Benz Virtual Assistant</p>
            <h1>
              Your Mercedes-Benz concierge for models, electric mobility, and
              ownership care.
            </h1>
            <p className="hero__description">
              Discover the craftsmanship of our sedans, SUVs, and Mercedes-AMG
              portfolio. Learn about electric EQ innovations, service guidance,
              and bespoke experiences crafted for you.
            </p>
            <div className="hero__actions">
              <Link
                className="button button--primary"
                href="https://www.mercedes-benz.com/en/dealers/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Find a Dealer
              </Link>
              <Link
                className="button button--ghost"
                href="https://www.mercedes-benz.com/en/vehicles/service/test-drive/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Test Drive
              </Link>
            </div>
          </div>
          <div className="hero__image" role="presentation" aria-hidden>
            <div className="hero__glow" />
          </div>
        </section>

        <Highlights />
        <ChatPanel />
      </main>
      <footer className="footer">
        <p>
          Mercedes-Benz – The Best or Nothing. For personalized support, contact
          your authorized Mercedes-Benz partner.
        </p>
      </footer>
    </div>
  );
}
