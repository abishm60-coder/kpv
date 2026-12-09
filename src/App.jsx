import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import KudilGallery from './components/KudilGallery';
import TeamSection from './components/TeamSection';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import YearDetailPage from './components/YearDetailPage';
import Footer from './components/Footer';
import { kudilYears } from './data/kudilYears';
import { NAV_ITEMS } from './data/siteContent';

function getYearFromHash() {
  const match = window.location.hash.match(/^#year\/(\d{4})$/);
  if (!match) return null;
  const yearNum = Number(match[1]);
  return kudilYears.find((y) => y.year === yearNum && y.status !== 'upcoming') || null;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedYear, setSelectedYear] = useState(() => getYearFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      const nextYear = getYearFromHash();
      setSelectedYear(nextYear);
      if (nextYear) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (selectedYear) {
      setActiveSection('gallery');
      return undefined;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => navObserver.observe(section));
    return () => navObserver.disconnect();
  }, [selectedYear]);

  useEffect(() => {
    if (selectedYear) return undefined;

    const revealNodes = document.querySelectorAll('.reveal');
    if (revealNodes.length === 0) return undefined;

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
    return () => revealObserver.disconnect();
  }, [selectedYear]);

  const handleSelectYear = useCallback((yearItem) => {
    if (!yearItem || yearItem.status === 'upcoming') return;
    window.location.hash = `#year/${yearItem.year}`;
    setSelectedYear(yearItem);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      if (selectedYear) {
        setSelectedYear(null);
        window.history.replaceState(null, '', `#${sectionId}`);
        requestAnimationFrame(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      }
    },
    [selectedYear]
  );

  return (
    <div className="app-shell">
      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />
      <main>
        {selectedYear ? (
          <YearDetailPage
            yearItem={selectedYear}
            onBack={() => handleNavigateSection('gallery')}
            onSelectYear={handleSelectYear}
          />
        ) : (
          <>
            <Hero />
            <KudilGallery onSelectYear={handleSelectYear} />
            <AboutSection />
            <TeamSection />
            <LocationSection />
          </>
        )}
      </main>
      <Footer onNavigateSection={handleNavigateSection} />
    </div>
  );
}
