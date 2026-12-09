import { useScrollReveal } from "../hooks/useScrollReveal";

export default function CumbriaLeague2027() {
  const ref = useScrollReveal();

  return (
    <section className="league-page" id="cumbria-league" ref={ref}>
      <div className="league-page__hero">
        <div className="league-page__hero-wave league-page__hero-wave--one" />
        <div className="league-page__hero-wave league-page__hero-wave--two" />
        <div className="container league-page__hero-inner">
          <a className="league-page__back" href="/home#timetable">← Back to club schedule</a>
          <span className="section-label">County competition · 2027</span>
          <h1 className="league-page__title">Cumbrian Recreational <em>Volleyball League</em></h1>
          <p className="league-page__intro">
            We are proud that Whitehaven Waves is a contributor and participating team in the
            Cumbrian Recreational Volleyball League. The league brings recreational teams from
            across Cumbria together for regular competition, shared venues and a round-robin format.
          </p>
          <div className="league-page__hero-note">
            <span className="league-page__note-mark" aria-hidden="true">2027</span>
            <span>Building the game across Cumbria</span>
          </div>
        </div>
      </div>

      <div className="container league-page__content">
        <div className="league-page__intro-grid">
          <article className="league-info-card reveal">
            <span className="league-info-card__number">01</span>
            <h2>More than weekly training</h2>
            <p>
              Alongside our regular club sessions, the league gives players the opportunity to
              represent their teams, meet other clubs and enjoy a wider programme of recreational
              volleyball across the county.
            </p>
          </article>
          <article className="league-info-card league-info-card--accent reveal">
            <span className="league-info-card__number">02</span>
            <h2>League at a glance</h2>
            <ul className="league-facts">
              <li><strong>6</strong><span>participating teams</span></li>
              <li><strong>3</strong><span>teams in each round-robin fixture</span></li>
              <li><strong>Bi-weekly</strong><span>competition schedule</span></li>
              <li><strong>4</strong><span>listed venues across Cumbria</span></li>
            </ul>
          </article>
        </div>

        <section className="league-gallery-section" aria-labelledby="league-overview-heading">
          <div className="league-section-heading reveal">
            <span className="section-label">The 2027 season</span>
            <h2 className="section-title" id="league-overview-heading">League overview</h2>
            <p>The season information and participating clubs, as shared by the league.</p>
          </div>
          <figure className="league-poster league-poster--overview reveal">
            <img
              src="/Messenger_creation_1638100041693810.jpeg"
              alt="Cumbrian Recreational Volleyball League 2027 overview poster. It lists six teams, a three-team bi-weekly round robin, a 3 January start and venues at St Bees, Dalston, St John's and University of Cumbria sport halls."
              loading="lazy"
            />
            <figcaption>2027 league overview, participating teams and venues.</figcaption>
          </figure>
        </section>

        <section className="league-gallery-section league-gallery-section--fixtures" aria-labelledby="league-fixtures-heading">
          <div className="league-section-heading reveal">
            <span className="section-label">Dates and match-ups</span>
            <h2 className="section-title" id="league-fixtures-heading">Fixture schedule</h2>
            <p>Use the fixture poster below as the reference for the published league dates, venues and team match-ups.</p>
          </div>
          <figure className="league-poster league-poster--fixtures reveal">
            <img
              src="/Messenger_creation_2439413863459871.jpeg"
              alt="Cumbrian Recreational Volleyball League fixture table showing dates, venues and three teams for each round from 3 January to 9 May."
              loading="lazy"
            />
            <figcaption>Published 2027 fixture schedule. Check with the league organisers for any later changes.</figcaption>
          </figure>
        </section>

        <div className="league-page__closing reveal">
          <div className="league-page__closing-wave" />
          <span className="section-label">Whitehaven Waves</span>
          <h2>Representing our corner of Cumbria.</h2>
          <p>
            We look forward to taking part, developing our players and helping recreational
            volleyball continue to grow throughout the county.
          </p>
          <a className="btn btn--primary" href="/home#contact">Get in touch with the club</a>
        </div>
      </div>
    </section>
  );
}
