import { useState } from "react";
import "./TheKit.css";

export default function TheKit() {
  const [isOpen, setIsOpen] = useState(false);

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
          <p>Move over the kit or select it to reveal what brings us together.</p>
        </div>

        <button
          type="button"
          className={`kit-display${isOpen ? " is-open" : ""}`}
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Hide the Whitehaven Waves club message" : "Reveal the Whitehaven Waves club message"}
        >
          <span className="kit-display__message">
            <span className="kit-display__kicker">One club · One identity</span>
            <span className="kit-display__title">Wear the waves.</span>
            <span className="kit-display__copy">
              Whether we are training in Whitehaven or representing the club across
              Cumbria, our kit is part of what brings the team together.
            </span>
          </span>

          <span className="kit-display__image kit-display__image--front">
            <img src="/KitFront.png" alt="Front of the Whitehaven Waves club kit" draggable={false} />
          </span>
          <span className="kit-display__image kit-display__image--back">
            <img src="/KitBack.png" alt="Back of the Whitehaven Waves club kit" draggable={false} />
          </span>

          <span className="kit-display__caption kit-display__caption--front">Front</span>
          <span className="kit-display__caption kit-display__caption--back">Back</span>
          <span className="kit-display__hint">{isOpen ? "Select to close" : "Hover or select to reveal"}</span>
        </button>
      </div>
    </section>
  );
}
