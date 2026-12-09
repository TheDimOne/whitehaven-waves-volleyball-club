import { useScrollReveal } from "../hooks/useScrollReveal";
import { useCountUp } from "../hooks/useCountUp";
import { getYearsActive } from "../lib/anniversary";

function StatCounter({
  target,
  label,
  displayValue,
}: {
  target: number;
  label: string;
  displayValue?: string;
}) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="stat">
      <span className="stat__number" ref={ref}>{displayValue ?? value}</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}

const galleryItems = [
  {
    src: "/outdoor-volleyball-team.jpeg",
    alt: "Whitehaven Waves players together at an outdoor volleyball event",
    caption: "Outdoor Volleyball",
  },
  {
    src: "/indoor-volleyball-session.jpeg",
    alt: "Players taking part in an indoor volleyball session",
    caption: "Indoor Volleyball",
  },
  {
    src: "/unily-tournament-team.jpeg",
    alt: "Whitehaven Waves players at the UNILY volleyball tournament",
    caption: "UNILY Tournament",
  },
  {
    src: "/team-social-evening.png",
    alt: "Whitehaven Waves teammates spending time together after an event",
    caption: "Team Social",
  },
];

export default function About() {
  const ref = useScrollReveal();
  const yearsActive = getYearsActive();
  const loopingGalleryItems = [...galleryItems, ...galleryItems];

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="wave-divider wave-divider--top" />
      <div className="container">
        <div className="about__grid">
          <div className="about__text reveal">
            <span className="section-label">Who We Are</span>
            <h2 className="section-title">Volleyball is our<br />heartbeat</h2>
            <p className="about__body">Founded in the coastal town of Whitehaven, the Waves are more than a volleyball team — we're a family forged by the tides. From early days to aged waves, our players bring the relentless energy of the ocean to every set, spike, and serve.</p>
            <p className="about__body">We believe in building athletes who are fearless on the court and grounded off it. Training hard, playing harder, and always showing up for each other — that's the Waves way.</p>
            <div className="about__stats">
              <StatCounter key={yearsActive} target={yearsActive} label="Years Active" />
              <StatCounter target={0} displayValue="∞" label="Memories Made" />
            </div>
          </div>

          <div className="about__gallery reveal reveal--right">
            <div className="gallery-scroll">
              <div className="gallery-scroll__track">
                {loopingGalleryItems.map((item, i) => (
                  <figure key={`${item.src}-${i}`} className="gallery-card">
                    <img
                      className="gallery-card__image"
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                    />
                    <figcaption className="gallery-card__caption">{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wave-divider wave-divider--bottom" />
    </section>
  );
}
