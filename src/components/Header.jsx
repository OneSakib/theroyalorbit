'use client';

import { useSite } from './SiteProvider';

export default function Header() {
  const { t, theme, toggleLang, toggleTheme } = useSite();
  const n = t.nav;
  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl position-relative d-flex align-items-center">
        <a className="logo d-flex align-items-center me-auto" href="#hero">
          <h1 className="sitename">The Royal Orbit</h1>
        </a>
        <nav id="navmenu" className="navmenu">
          <ul>
            <li><a className="active" href="#hero">{n.home}</a></li>
            <li><a href="#about">{n.about}</a></li>
            <li><a href="#amenities">{n.amenities}</a></li>
            <li><a href="#rooms">{n.rooms}</a></li>
            <li><a href="#gallery">{n.gallery}</a></li>
            <li><a href="#faq">{n.faq}</a></li>
            <li><a href="#contact">{n.contact}</a></li>
          </ul>
          <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>
        <div className="header-controls d-flex align-items-center">
          <button type="button" className="ctrl-btn lang-btn" onClick={toggleLang} aria-label={t.controls.switchLabel} title={t.controls.switchLabel}>
            {t.controls.switchTo}
          </button>
          <button
            type="button"
            className="ctrl-btn theme-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.controls.light : t.controls.dark}
            title={theme === 'dark' ? t.controls.light : t.controls.dark}
          >
            <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`}></i>
          </button>
        </div>
        <a className="btn-getstarted" href="tel:+918865832516">{n.bookNow}</a>
      </div>
    </header>
  );
}
