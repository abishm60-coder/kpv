export default function KudilYearCard({ item, onOpenYear }) {
  const { year, status, label, folderHint, coverImage } = item;
  const isUpcoming = status === 'upcoming';
  const isLatest = status === 'latest';

  const cardClasses = [
    'year-card',
    isLatest ? 'year-card--latest' : '',
    isUpcoming ? 'year-card--upcoming' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClasses} aria-label={`KPV Kudil ${year}`}>
      <div className="year-card__media">
        {isUpcoming ? (
          <div className="year-card__upcoming-visual">
            <span className="year-card__upcoming-badge">Coming Soon</span>
            <p className="year-card__upcoming-title">Loading…</p>
            <p className="year-card__upcoming-sub">
              The next chapter of KPV Kudil is on the way.
            </p>
            <div className="loading-track" aria-hidden="true">
              <div className="loading-track__bar" />
            </div>
          </div>
        ) : coverImage ? (
          <button
            type="button"
            className="year-card__img-button"
            onClick={() => onOpenYear(item)}
            aria-label={`Open KPV Kudil ${year} page`}
          >
            <img
              src={coverImage}
              alt={`KPV Kudil ${year} cover`}
              className="year-card__img"
              loading="lazy"
            />
          </button>
        ) : (
          <button
            type="button"
            className="year-card__placeholder year-card__placeholder-btn"
            onClick={() => onOpenYear(item)}
            aria-label={`Open KPV Kudil ${year} page`}
          >
            <span className="year-card__placeholder-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <circle cx="8.5" cy="10.5" r="1.5" />
                <path d="M21 16l-5-4.5L9 19" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="year-card__placeholder-title">
              Kudil {year} — Photo Slot
            </p>
            <p className="year-card__placeholder-hint">
              Add images in <code>{folderHint}</code>
            </p>
          </button>
        )}
      </div>

      <div className="year-card__body">
        <h3 className="year-card__year">
          {isUpcoming ? (
            year
          ) : (
            <button
              type="button"
              className="year-card__title-btn"
              onClick={() => onOpenYear(item)}
            >
              {year}
            </button>
          )}
        </h3>
        {label && <span className="year-card__tag">{label}</span>}
      </div>
    </article>
  );
}
