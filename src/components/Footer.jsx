import { SITE_CONTENT } from '../data/siteContent';

export default function Footer() {
  const { footer } = SITE_CONTENT;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-bottom">
          <span>{footer.copyright}</span>
          <span>Kuthiraipanthivilai · Madathattuvilai · Villukuri</span>
        </div>
      </div>
    </footer>
  );
}
