import { useState } from 'react';
import { SITE_CONTENT } from '../data/siteContent';

export default function KpvLogo({ className = '', size = 'sm' }) {
  const [hasError, setHasError] = useState(false);

  return (
    <span className={`kpv-logo-wrap ${className}`.trim()}>
      {!hasError ? (
        <img
          src={SITE_CONTENT.logo.src}
          alt={SITE_CONTENT.logo.alt}
          className="kpv-logo-img"
          onError={() => setHasError(true)}
        />
      ) : (
        <span
          className={`kpv-logo-fallback kpv-logo-fallback--${size}`}
          role="img"
          aria-label={SITE_CONTENT.logo.alt}
          title="Place kpv-logo.webp in public/images/kpv-logo.webp"
        >
          <span className="kpv-logo-fallback__code">KPV</span>
        </span>
      )}
    </span>
  );
}
