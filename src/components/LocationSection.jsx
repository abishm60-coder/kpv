import { GOOGLE_MAPS_URL, SITE_CONTENT } from '../data/siteContent';

export default function LocationSection() {
  const { location } = SITE_CONTENT;

  return (
    <section
      id="contact"
      className="section location-section"
      aria-labelledby="location-heading"
    >
      <div className="container">
        <header className="section-header reveal">
          <span className="section-eyebrow">Location &amp; Contact</span>
          <h2 id="location-heading" className="section-title">
            {location.heading}
          </h2>
        </header>

        <div className="location-grid reveal">
          <div className="location-card">
            <ul className="location-details">
              <li className="location-detail">
                <span className="location-detail__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                </span>
                <div>
                  <p className="location-detail__title">Address</p>
                  <p className="location-detail__value">
                    {location.addressLines[0]}
                    <br />
                    {location.addressLines[1]}
                  </p>
                </div>
              </li>

              <li className="location-detail">
                <span className="location-detail__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v18M8 7h8M5 21h14M7 21V11l5-3 5 3v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="location-detail__title">Shrine</p>
                  <p className="location-detail__value">{location.shrine}</p>
                </div>
              </li>

              <li className="location-detail">
                <span className="location-detail__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <p className="location-detail__title">Kudil Season</p>
                  <p className="location-detail__value">{location.season}</p>
                </div>
              </li>
            </ul>

            <div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--dark"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                {location.ctaLabel}
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div>
              <h3 className="contact-card__title">Community Contact</h3>
              <p className="contact-card__text">
                {location.contactNote}
              </p>
            </div>
            <div className="contact-card__notice">
              Visitors are warmly welcome to Kuthiraipanthivilai during the
              annual December Kudil season. Use the Google Maps link to navigate
              directly to the street.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
