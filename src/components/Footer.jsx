'use client';

import { useSite } from './SiteProvider';
import { PHONE_1, PHONE_2 } from '@/lib/content';

export default function Footer() {
  const { t } = useSite();
  const f = t.footer;
  const n = t.nav;
  return (
    <>
      <footer id="footer" className="footer">
        <div className="container footer-top">
          <div className="row gy-4">
            <div className="col-lg-5 col-md-12 footer-about">
              <a className="d-flex align-items-center" href="#hero">
                <span className="sitename">The Royal Orbit</span>
              </a>
              <div className="footer-contact pt-3">
                <p>{f.addressLines[0]}</p>
                <p>{f.addressLines[1]}</p>
                <p>{f.addressLines[2]}</p>
                <p className="mt-3">
                  <strong>{f.phone}</strong> <a href="tel:+918865832516">{PHONE_1}</a>, <a href="tel:+918923246999">{PHONE_2}</a>
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 footer-links">
              <h4>{f.quick}</h4>
              <ul>
                <li><i className="bi bi-chevron-right"></i> <a href="#about">{n.about}</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#amenities">{n.amenities}</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#rooms">{n.rooms}</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#gallery">{n.gallery}</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#faq">{n.faq}</a></li>
              </ul>
            </div>
            <div className="col-lg-4 col-md-6 footer-links">
              <h4>{f.book}</h4>
              <p>{f.bookText}</p>
              <div className="social-links d-flex">
                <a href="tel:+918865832516" aria-label={f.call}><i className="bi bi-telephone"></i></a>
                <a href={`https://wa.me/918865832516?text=${encodeURIComponent(t.whatsappText)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="bi bi-whatsapp"></i></a>
              </div>
            </div>
          </div>
        </div>
        <div className="container copyright text-center mt-4">
          <p>© <span>{f.copyright}</span> <strong className="px-1 sitename">The Royal Orbit</strong> <span>{f.rights}</span></p>
          <div className="credits">
            {f.credit}{' '}
            <a href="https://www.linkedin.com/in/sakib-malik/" target="_blank" rel="noopener noreferrer">
              <i className="bi bi-linkedin"></i> Sakib Malik
            </a>
          </div>
        </div>
      </footer>
      <a id="scroll-top" className="scroll-top d-flex align-items-center justify-content-center" href="#" aria-label={f.top}>
        <i className="bi bi-arrow-up-short"></i>
      </a>
    </>
  );
}
