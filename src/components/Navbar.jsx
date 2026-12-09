import { useState } from 'react';
import { NAV_ITEMS } from '../data/siteContent';
import KpvLogo from './KpvLogo';

export default function Navbar({ activeSection, onNavigateSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (sectionId) => {
    setMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <a
          href="#home"
          className="navbar-brand"
          aria-label="KPV Kudil Home"
          onClick={() => handleLinkClick('home')}
        >
          <KpvLogo className="navbar-brand__logo" size="sm" />
          <span className="navbar-brand__text">
            <span className="navbar-brand__title">KPV Kudil</span>
            <span className="navbar-brand__sub">Kuthiraipanthivilai</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`navbar-link${activeSection === item.id ? ' is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                  onClick={() => handleLinkClick(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
      >
        <ul className="mobile-menu__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`mobile-menu__link${activeSection === item.id ? ' is-active' : ''}`}
                aria-current={activeSection === item.id ? 'page' : undefined}
                onClick={() => handleLinkClick(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
