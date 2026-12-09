import { SITE_CONTENT } from '../data/siteContent';

export default function AboutSection() {
  const { about } = SITE_CONTENT;

  return (
    <section
      id="about"
      className="section about-section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <header className="section-header reveal">
          <span className="section-eyebrow">Community Heritage</span>
          <h2 id="about-heading" className="section-title">
            {about.heading}
          </h2>
        </header>

        <div className="about-top reveal">
          <div className="about-emblem-card">
            <img
              src="/images/about-kudil.jpg"
              alt="KPV Kudil collection from 2018 to 2025"
              className="about-emblem-logo"
              loading="lazy"
            />
          </div>
          <div>
            <p className="about-intro">{about.intro}</p>
          </div>
        </div>

        <div className="about-story reveal">
          <div className="about-story__content">
            <h3 className="about-story__heading tamil-text">
              {about.tamilStory.heading}
            </h3>
            {about.tamilStory.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-story__paragraph tamil-text">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-stats" aria-label="KPV Kudil highlights">
            {about.tamilStory.stats.map((stat) => (
              <div key={stat.label} className="about-stat">
                <span className="about-stat__value">{stat.value}</span>
                <span className="about-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-cards reveal">
          {about.blocks.map((block) => (
            <div key={block.label} className="info-card">
              <h3 className="info-card__label">{block.label}</h3>
              {block.lines.map((line) => (
                <p
                  key={line}
                  className={`info-card__line${block.isTamil ? ' tamil-text' : ''}`}
                >
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
