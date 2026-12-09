import { kudilYears } from '../data/kudilYears';
import { SITE_CONTENT } from '../data/siteContent';
import KudilYearCard from './KudilYearCard';

export default function KudilGallery({ onSelectYear }) {
  const { gallery } = SITE_CONTENT;

  return (
    <section
      id="gallery"
      className="section gallery-section"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <header className="section-header reveal">
          <span className="section-eyebrow">2018 – 2026</span>
          <h2 id="gallery-heading" className="section-title">
            {gallery.heading}
          </h2>
          <p className="section-subtitle">{gallery.supportingLine}</p>
        </header>

        <div className="gallery-grid reveal">
          {kudilYears.map((item) => (
            <KudilYearCard
              key={item.year}
              item={item}
              onOpenYear={onSelectYear}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
