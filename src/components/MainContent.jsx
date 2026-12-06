'use client';

import { useSite } from './SiteProvider';
import { PHONE_1, PHONE_2, PLUS_CODE, MAPS_PLACE_URL, MAPS_DIRECTIONS_URL } from '@/lib/content';

export default function MainContent() {
  const { t } = useSite();
  const wa = `https://wa.me/918865832516?text=${encodeURIComponent(t.whatsappText)}`;

  return (
    <main className="main">
      {/* Hero */}
      <section id="hero" className="hero section dark-background">
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-6 order-2 order-lg-1 d-flex flex-column justify-content-center" data-aos="zoom-out">
              <h1>{t.hero.title}</h1>
              <p>{t.hero.sub}</p>
              <div className="hero-rating mb-3">
                <span className="stars">
                  {[0, 1, 2, 3, 4].map((i) => <i key={i} className="bi bi-star-fill"></i>)}
                </span>{' '}
                <strong>5.0</strong>{' '}
                <a href={MAPS_PLACE_URL} target="_blank" rel="noopener noreferrer" title={t.hero.ratingLink} className="rating-link">{t.hero.rating}</a>
              </div>
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <a href="tel:+918865832516" className="btn-get-started">{t.hero.call}</a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-watch-video d-flex align-items-center">
                  <i className="bi bi-whatsapp"></i><span>{t.hero.whatsapp}</span>
                </a>
              </div>
            </div>
            <div className="col-lg-6 order-1 order-lg-2 hero-img" data-aos="zoom-out" data-aos-delay="200">
              <img src="/assets/img/image-2.jpg" alt={t.hero.imgAlt} className="img-fluid animated" width="600" height="400" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about section">
        <div className="container section-title" data-aos="fade-up">
          <h2>{t.about.title}</h2>
          <p>{t.about.sub}</p>
        </div>
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-6 content" data-aos="fade-up" data-aos-delay="100">
              <p>{t.about.p1}</p>
              <ul>
                {t.about.points.map((p) => (
                  <li key={p}><i className="bi bi-check2-circle"></i><span>{p}</span></li>
                ))}
              </ul>
            </div>
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
              <p><i className="bi bi-geo-alt-fill"></i> {t.about.address}</p>
              <p>
                <i className="bi bi-telephone-fill"></i> <a href="tel:+918865832516">{PHONE_1}</a> | <a href="tel:+918923246999">{PHONE_2}</a>
              </p>
              <p>{t.about.closing}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className="services section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>{t.amenities.title}</h2>
          <p>{t.amenities.sub}</p>
        </div>
        <div className="container">
          <div className="row gy-4">
            {t.amenities.items.map((a, i) => (
              <div key={a.icon} className="col-xl-3 col-md-6 d-flex" data-aos="fade-up" data-aos-delay={100 + (i % 4) * 100}>
                <div className="service-item position-relative">
                  <div className="icon"><i className={`bi ${a.icon} icon`}></i></div>
                  <h4>{a.title}</h4>
                  <p>{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms & price */}
      <section id="rooms" className="pricing section">
        <div className="container section-title" data-aos="fade-up">
          <h2>{t.rooms.title}</h2>
          <p>{t.rooms.sub}</p>
        </div>
        <div className="container">
          <div className="row gy-4 justify-content-center">
            <div className="col-lg-5 col-md-8" data-aos="zoom-in" data-aos-delay="200">
              <div className="pricing-item featured">
                <h3>{t.rooms.name}</h3>
                <h4><sup>₹</sup>1200<span>{t.rooms.per}</span></h4>
                <ul>
                  {t.rooms.includes.map((r) => (
                    <li key={r}><i className="bi bi-check"></i><span>{r}</span></li>
                  ))}
                </ul>
                <a href="tel:+918865832516" className="buy-btn">{t.rooms.call}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="portfolio section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>{t.gallery.title}</h2>
          <p>{t.gallery.sub}</p>
        </div>
        <div className="container">
          <div className="row gy-4" data-aos="fade-up" data-aos-delay="100">
            {t.gallery.items.map(({ n, name }) => (
              <div key={n} className="col-lg-4 col-md-6 portfolio-item">
                <a href={`/assets/img/image-${n}.jpg`} className="glightbox" data-gallery="hotel-gallery" data-title={name} title={name}>
                  <img src={`/assets/img/image-${n}.jpg`} alt={name} className="img-fluid gallery-img" loading="lazy" width="500" height="375" />
                </a>
                <p className="gallery-caption">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section id="call-to-action" className="call-to-action section dark-background">
        <img src="/assets/img/image-3.jpg" alt="" loading="lazy" />
        <div className="container">
          <div className="row" data-aos="zoom-in" data-aos-delay="100">
            <div className="col-xl-9 text-center text-xl-start">
              <h3>{t.cta.title}</h3>
              <p>{t.cta.text}</p>
            </div>
            <div className="col-xl-3 cta-btn-container text-center">
              <a className="cta-btn align-middle" href="tel:+918865832516">{t.cta.button}</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="faq-2 section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>{t.faq.title}</h2>
          <p>{t.faq.sub}</p>
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="faq-container">
                {t.faq.items.map(([q, a], i) => (
                  <div key={i} className={`faq-item${i === 0 ? ' faq-active' : ''}`} data-aos="fade-up" data-aos-delay={200 + i * 50}>
                    <i className="faq-icon bi bi-question-circle"></i>
                    <h3>{q}</h3>
                    <div className="faq-content"><p>{a}</p></div>
                    <i className="faq-toggle bi bi-chevron-right"></i>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact section">
        <div className="container section-title" data-aos="fade-up">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.sub}</p>
        </div>
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-5">
              <div className="info-wrap">
                <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="200">
                  <i className="bi bi-geo-alt flex-shrink-0"></i>
                  <div>
                    <h3>{t.contact.address}</h3>
                    <p>{t.contact.addressLines[0]}</p>
                    <p>{t.contact.addressLines[1]}</p>
                    <p>{t.contact.addressLines[2]}</p>
                  </div>
                </div>
                <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="300">
                  <i className="bi bi-telephone flex-shrink-0"></i>
                  <div>
                    <h3>{t.contact.call}</h3>
                    <p><a href="tel:+918865832516">{PHONE_1}</a></p>
                    <p><a href="tel:+918923246999">{PHONE_2}</a></p>
                  </div>
                </div>
                <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="350">
                  <i className="bi bi-map flex-shrink-0"></i>
                  <div>
                    <h3>{t.contact.maps}</h3>
                    <p><a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">{t.contact.directions}</a></p>
                    <p>{t.contact.plus}: {PLUS_CODE}</p>
                  </div>
                </div>
                <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="400">
                  <i className="bi bi-whatsapp flex-shrink-0"></i>
                  <div>
                    <h3>{t.contact.whatsapp}</h3>
                    <p><a href={wa} target="_blank" rel="noopener noreferrer">{t.contact.chat}</a></p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <iframe
                className="contact-map"
                title={t.contact.mapTitle}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.8617837222064!2d77.54439867500693!3d29.95465402282028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eeb8e24c40287%3A0x55e62d65f5cbe873!2sThe%20Royal%20Orbit!5e0!3m2!1sen!2sin!4v1739694290417!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp button */}
      <a className="whatsapp-float" href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <i className="bi bi-whatsapp"></i>
        <span>{t.whatsappButton}</span>
      </a>
    </main>
  );
}
