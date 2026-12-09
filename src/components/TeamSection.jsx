import { SITE_CONTENT } from '../data/siteContent';

export default function TeamSection() {
  const { team } = SITE_CONTENT;

  return (
    <section
      id="team"
      className="section team-section"
      aria-labelledby="team-heading"
    >
      <div className="container">
        <header className="section-header reveal">
          <span className="section-eyebrow">{team.eyebrow}</span>
          <h2 id="team-heading" className="section-title">
            {team.heading}
          </h2>
          <p className="section-subtitle">{team.supportingLine}</p>
        </header>

        <div className="team-grid reveal">
          {team.photos.map((photo, index) => (
            <div
              key={photo.src}
              className={`team-card${index === 0 ? ' team-card--featured' : ''}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="team-card__img"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
