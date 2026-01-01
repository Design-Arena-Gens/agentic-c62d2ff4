import { featuredHighlights, quickTopics } from "@/lib/responses";

export function Highlights() {
  return (
    <section className="highlights" aria-label="Mercedes-Benz Highlights">
      <div className="highlights__content">
        <h2 className="section-title">Crafted for Your Journey</h2>
        <p className="section-subtitle">
          From precision engineering to personalized ownership support, Mercedes-Benz
          delivers a seamless experience at every turn.
        </p>

        <div className="highlights__grid">
          {featuredHighlights.map((highlight) => (
            <article className="highlight-card" key={highlight.title}>
              <h3>{highlight.title}</h3>
              <p>{highlight.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <aside className="topics" aria-label="Popular topics">
        <h2 className="section-title">Popular Topics</h2>
        <ul className="topics__list">
          {quickTopics.map((topic) => (
            <li key={topic.title} className="topics__item">
              <span className="topics__title">{topic.title}</span>
              <p className="topics__description">{topic.description}</p>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

