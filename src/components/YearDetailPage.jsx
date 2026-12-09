import { useEffect, useMemo, useRef, useState } from 'react';
import { kudilYears } from '../data/kudilYears';

export default function YearDetailPage({ yearItem, onBack, onSelectYear }) {
  const completedYears = kudilYears.filter((y) => y.status !== 'upcoming');
  const currentIndex = completedYears.findIndex((y) => y.year === yearItem.year);
  const prevYear = currentIndex > 0 ? completedYears[currentIndex - 1] : null;
  const nextYear =
    currentIndex >= 0 && currentIndex < completedYears.length - 1
      ? completedYears[currentIndex + 1]
      : null;

  const mediaItems = useMemo(() => {
    const imgs = (yearItem.images || []).map((img) => ({
      type: 'image',
      src: img.src,
      alt: img.alt || `KPV Kudil ${yearItem.year} at Kuthiraipanthivilai`,
    }));
    const vids = (yearItem.videos || []).map((vid) => ({
      type: 'video',
      src: vid.src,
      alt: `KPV Kudil ${yearItem.year} video`,
    }));
    return [...imgs, ...vids];
  }, [yearItem]);

  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    setActiveIndex(null);
  }, [yearItem.year]);

  useEffect(() => {
    if (activeIndex === null || mediaItems.length === 0) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % mediaItems.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + mediaItems.length) % mediaItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, mediaItems.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || mediaItems.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % mediaItems.length);
      } else {
        setActiveIndex(
          (prev) => (prev - 1 + mediaItems.length) % mediaItems.length
        );
      }
    }
    touchStartX.current = null;
  };

  const activeMedia =
    activeIndex !== null ? mediaItems[activeIndex] : null;

  return (
    <section className="section year-detail-page" aria-labelledby="year-page-heading">
      <div className="container">
        <div className="year-detail__topbar">
          <button
            type="button"
            className="year-detail__back"
            onClick={onBack}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Kudil Gallery
          </button>

          {yearItem.label && (
            <span className="year-card__tag">{yearItem.label}</span>
          )}
        </div>

        <header className="year-detail__header">
          <p className="section-eyebrow">Kuthiraipanthivilai · KPV</p>
          <h1 id="year-page-heading" className="year-detail__title">
            KPV Kudil {yearItem.year}
          </h1>
          <p className="year-detail__subtitle tamil-text">
            பதுவை புனித அந்தோணியார் நற்பணிமன்றம் · KPV
          </p>
        </header>

        {mediaItems.length > 0 ? (
          <div className="year-detail__gallery">
            {mediaItems.map((media, idx) => (
              <figure key={media.src + idx} className="year-detail__figure">
                {media.type === 'image' ? (
                  <button
                    type="button"
                    className="year-detail__media-btn"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${media.alt} (${idx + 1} of ${mediaItems.length})`}
                  >
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="year-detail__img"
                      loading="lazy"
                    />
                  </button>
                ) : (
                  <div className="year-detail__video-wrap">
                    <video
                      src={media.src}
                      controls
                      playsInline
                      preload="metadata"
                      className="year-detail__video"
                    />
                    <button
                      type="button"
                      className="year-detail__expand-btn"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Open video in 1-by-1 viewer (${idx + 1} of ${mediaItems.length})`}
                    >
                      View 1 by 1
                    </button>
                  </div>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div className="year-detail__empty">
            <span className="year-card__placeholder-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <circle cx="8.5" cy="10.5" r="1.5" />
                <path d="M21 16l-5-4.5L9 19" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="year-detail__empty-title">
              KPV Kudil {yearItem.year} Photographs Coming Soon
            </h2>
            <p className="year-detail__empty-text">
              Add the {yearItem.year} Kudil photographs inside{' '}
              <code>{yearItem.folderHint}</code> and register them in{' '}
              <code>src/data/kudilYears.js</code>.
            </p>
          </div>
        )}

        <nav className="year-detail__pager" aria-label="Year navigation">
          <div>
            {prevYear && (
              <button
                type="button"
                className="btn btn--dark"
                onClick={() => onSelectYear(prevYear)}
              >
                ← {prevYear.year}
              </button>
            )}
          </div>
          <div>
            {nextYear && (
              <button
                type="button"
                className="btn btn--dark"
                onClick={() => onSelectYear(nextYear)}
              >
                {nextYear.year} →
              </button>
            )}
          </div>
        </nav>
      </div>

      {activeMedia && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="year-lightbox-title"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="lightbox-header">
              <h3 id="year-lightbox-title" className="lightbox-title">
                {yearItem.year}
              </h3>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close media viewer"
                onClick={() => setActiveIndex(null)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <div className="lightbox-stage">
              {activeMedia.type === 'image' ? (
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  className="lightbox-img"
                />
              ) : (
                <video
                  src={activeMedia.src}
                  controls
                  autoPlay
                  playsInline
                  className="lightbox-video"
                />
              )}

              {mediaItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--prev"
                    aria-label="Previous item"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + mediaItems.length) % mediaItems.length
                      )
                    }
                  >
                    &#8249;
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--next"
                    aria-label="Next item"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % mediaItems.length)
                    }
                  >
                    &#8250;
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-footer">
              <span>{activeIndex + 1} / {mediaItems.length}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
