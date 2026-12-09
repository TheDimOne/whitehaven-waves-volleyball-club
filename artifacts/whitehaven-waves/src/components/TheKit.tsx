import { useState } from "react";
import "./TheKit.css";

type KitRevealCardProps = {
  image: string;
  side: "Front" | "Back";
};

function KitRevealCard({ image, side }: KitRevealCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <button
      type="button"
      className={`kit-card${isOpen ? " is-open" : ""}`}
      onClick={() => setIsOpen((open) => !open)}
      aria-label={`Reveal the Whitehaven Waves club message from the kit ${side.toLowerCase()}`}
      aria-expanded={isOpen}
    >
      <span className="kit-card__reveal" aria-hidden="true">
        <span className="kit-card__reveal-kicker">One club · One identity</span>
        <span className="kit-card__reveal-title">Wear the waves.</span>
        <span className="kit-card__reveal-copy">
          Whether we are training in Whitehaven or representing the club across
          Cumbria, our kit is part of what brings the team together.
        </span>
      </span>

      <img className="kit-card__piece kit-card__piece--upper" src={image} alt="" draggable={false} />
      <img className="kit-card__piece kit-card__piece--lower" src={image} alt="" draggable={false} />
      <span className="kit-card__label">{side} of the kit</span>
      <span className="kit-card__hint" aria-hidden="true">
        {isOpen ? "Click to close" : "Hover to reveal"}
      </span>
    </button>
  );
}

export default function TheKit() {
  return (
    <section className="kit-page">
      <div className="kit-page__hero">
        <div className="container kit-page__hero-inner">
          <a className="kit-page__back" href="/home">← Back to Whitehaven Waves</a>
          <span className="section-label">Club identity · Match day</span>
          <h1 className="kit-page__title">The <em>Kit</em></h1>
          <p className="kit-page__intro">
            The colours we wear. The club we represent. Explore the front and
            back of the Whitehaven Waves kit.
          </p>
        </div>
        <div className="kit-page__hero-wave kit-page__hero-wave--one" />
        <div className="kit-page__hero-wave kit-page__hero-wave--two" />
      </div>

      <div className="container kit-page__content">
        <div className="kit-page__display-heading">
          <span className="section-label">Whitehaven Waves · Official club kit</span>
          <h2>Made to represent.</h2>
          <p>Hover over either side of the kit to reveal what brings us together.</p>
        </div>

        <div className="kit-page__grid">
          <KitRevealCard image="/KitFront.png" side="Front" />
          <KitRevealCard image="/KitBack.png" side="Back" />
        </div>
      </div>
    </section>
  );
}
