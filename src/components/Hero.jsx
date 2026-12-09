import { GOOGLE_MAPS_URL, SITE_CONTENT } from '../data/siteContent';
import KpvLogo from './KpvLogo';

export default function Hero() {
  const { hero } = SITE_CONTENT;

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        <KpvLogo className="hero-logo" size="md" />
        <h1 id="hero-heading" className="hero-title">
          {hero.title}
        </h1>
        <p className="hero-subtitle tamil-text">{hero.supportingLine}</p>

        <div className="hero-status-strip">
          <span className="hero-status-strip__past">{hero.highlight}</span>
          <span className="hero-status-strip__divider" aria-hidden="true" />
          <span className="hero-status-strip__upcoming">{hero.upcoming}</span>
        </div>

        <div className="hero-actions">
          <a href="#gallery" className="btn btn--primary">
            {hero.primaryCta}
          </a>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
