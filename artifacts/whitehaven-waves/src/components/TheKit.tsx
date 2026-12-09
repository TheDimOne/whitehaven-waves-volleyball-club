import "./TheKit.css";
import { DotMatter } from "@dotmatter/react";
import { halftoneEffect } from "@dotmatter/shaders";

export default function TheKit() {
  return (
    <section className="kit-page">
      <div className="kit-page__hero">
        <div className="container kit-page__hero-inner">
          <a className="kit-page__back" href="/home">← Back to Whitehaven Waves</a>
          <span className="section-label">Club identity · Match day</span>
          <h1 className="kit-page__title">The <em>Kit</em></h1>
          <p className="kit-page__intro">
            The colours we wear. The club we represent. Take a closer look at the
            Whitehaven Waves jersey through an interactive particle display.
          </p>
        </div>
        <div className="kit-page__hero-wave kit-page__hero-wave--one" />
        <div className="kit-page__hero-wave kit-page__hero-wave--two" />
      </div>

      <div className="container kit-page__content">
        <div className="kit-page__display">
          <div className="kit-page__display-heading">
            <span className="section-label">Whitehaven Waves · Official club kit</span>
            <h2>Made to represent.</h2>
            <p>Move your pointer across the jersey to interact with the particles.</p>
          </div>
          <div className="kit-particle-frame">
            <img className="kit-particle-fallback" src="/kit/whitehaven-waves-jersey.webp" alt="Whitehaven Waves volleyball club jersey" loading="eager" />
            <DotMatter
              src="/kit/whitehaven-waves-jersey.webp"
              effect={halftoneEffect}
              alt="Whitehaven Waves volleyball club jersey"
              pointerMode="repel"
              ambient={{ mode: "wave", strength: 0.3 }}
              effectOptions={{ colorMode: 0 }}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", minHeight: "360px", touchAction: "pan-y" }}
            />
          </div>
          <div className="kit-page__caption">
            <span>HALFTONE</span><span>REPULSE INTERACTION</span><span>WAVE DRIFT · 0.3</span>
          </div>
        </div>
        <div className="kit-page__statement">
          <span className="section-label">One club · One identity</span>
          <h2>Wear the waves.</h2>
          <p>
            Whether we are training in Whitehaven or representing the club across Cumbria,
            our kit is part of what brings the team together.
          </p>
        </div>
      </div>
    </section>
  );
}
