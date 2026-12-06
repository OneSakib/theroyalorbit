const PHONE_1 = '+91-8865832516';
const PHONE_2 = '+91-8923246999';

const amenities = [
  { icon: 'bi-wifi', title: 'Free Wi-Fi', text: 'High-speed internet for all our guests, free of charge.' },
  { icon: 'bi-p-circle', title: 'Free Parking', text: 'Safe and convenient parking for your vehicle.' },
  { icon: 'bi-headset', title: '24/7 Support', text: 'Our team is available around the clock to help you.' },
  { icon: 'bi-shield-check', title: '24/7 Security', text: 'Regular sanitization, contactless check-in and round-the-clock security.' },
  { icon: 'bi-cup-hot', title: 'In-house Restaurant', text: 'Enjoy freshly prepared meals without leaving the hotel.' },
  { icon: 'bi-people', title: 'Event Spaces', text: 'Spaces for meetings, parties and conferences.' },
  { icon: 'bi-geo-alt', title: 'Prime Location', text: 'On Court Road, near Parsvnath Plaza in Saharanpur.' },
  { icon: 'bi-house-heart', title: 'Comfortable Rooms', text: 'Spacious, clean and well-furnished rooms for a restful stay.' },
];

const roomIncludes = [
  'Spacious, well-furnished room',
  'Free Wi-Fi',
  'Free parking',
  '24/7 customer support',
  'Prime location on Court Road',
];

const gallery = [2, 3, 4, 5, 6, 7, 8, 9];

const faqs = [
  ['What is the price for a room per night?', 'The price for a room at The Royal Orbit is ₹1200 per night.'],
  ['How can I book a room?', `Call us at ${PHONE_1} or ${PHONE_2}, message us on WhatsApp, or visit us at Chabara Complex, Near Parsvnath Plaza, Court Road, Saharanpur, Uttar Pradesh 247001.`],
  ['What are the check-in and check-out timings?', 'Check-in: 12 AM. Check-out: 12 PM.'],
  ['Do you offer free Wi-Fi?', 'Yes! We provide free high-speed Wi-Fi for all our guests.'],
  ['Is breakfast included in the room price?', 'No, breakfast is not included in the room price. Guests can enjoy meals at our in-house restaurant.'],
  ['Do you provide parking facilities?', 'Yes, we offer free parking for our guests.'],
  ['Can I cancel or modify my booking?', `Yes. Please call us at ${PHONE_1} in advance for any changes or cancellations.`],
  ['Are pets allowed in the hotel?', 'No, pets are not allowed.'],
  ['Do you have banquet or event spaces?', `Yes, we offer event spaces for meetings, parties and conferences. Contact us at ${PHONE_1} for more details.`],
  ['What safety measures do you have in place?', 'We follow strict hygiene and safety protocols, including regular sanitization, contactless check-in and 24/7 security.'],
];

export default function MainContent() {
  return (
    <main className="main">
      {/* Hero */}
      <section id="hero" className="hero section dark-background">
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-6 order-2 order-lg-1 d-flex flex-column justify-content-center" data-aos="zoom-out">
              <h1>Comfortable Stay in the Heart of Saharanpur</h1>
              <p>Spacious rooms, free Wi-Fi and free parking at just ₹1200 per night.</p>
              <div className="hero-rating mb-3">
                <span className="stars">
                  {[0, 1, 2, 3, 4].map((i) => <i key={i} className="bi bi-star-fill"></i>)}
                </span>{' '}
                <strong>5.0</strong> <span>on Google · 16 reviews</span>
              </div>
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <a href="tel:+918865832516" className="btn-get-started">Call to Book</a>
                <a href="https://wa.me/918865832516?text=Hello!%20I%20am%20interested%20in%20booking%20a%20room." target="_blank" rel="noopener noreferrer" className="btn-watch-video d-flex align-items-center">
                  <i className="bi bi-whatsapp"></i><span>WhatsApp Us</span>
                </a>
              </div>
            </div>
            <div className="col-lg-6 order-1 order-lg-2 hero-img" data-aos="zoom-out" data-aos-delay="200">
              <img src="/assets/img/image-2.jpg" alt="Room at The Royal Orbit" className="img-fluid animated" width="600" height="400" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about section">
        <div className="container section-title" data-aos="fade-up">
          <h2>About Us</h2>
          <p>Welcome to The Royal Orbit – where comfort meets luxury</p>
        </div>
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-6 content" data-aos="fade-up" data-aos-delay="100">
              <p>
                Located in the heart of Saharanpur, The Royal Orbit offers a perfect blend of elegance, comfort and
                affordability. Whether you&apos;re travelling for business or leisure, our well-furnished rooms, top-notch
                amenities and warm hospitality ensure a memorable stay.
              </p>
              <ul>
                <li><i className="bi bi-check2-circle"></i><span>Spacious &amp; comfortable rooms</span></li>
                <li><i className="bi bi-check2-circle"></i><span>Affordable rates – just ₹1200 per night</span></li>
                <li><i className="bi bi-check2-circle"></i><span>Free Wi-Fi &amp; parking</span></li>
                <li><i className="bi bi-check2-circle"></i><span>24/7 customer support</span></li>
              </ul>
            </div>
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
              <p><i className="bi bi-geo-alt-fill"></i> Chabara Complex, Near Parsvnath Plaza, Court Road, Mission Compound, Saharanpur, Uttar Pradesh 247001.</p>
              <p>
                <i className="bi bi-telephone-fill"></i> <a href="tel:+918865832516">{PHONE_1}</a> | <a href="tel:+918923246999">{PHONE_2}</a>
              </p>
              <p>Experience hospitality at its finest – The Royal Orbit awaits you!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className="services section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>Amenities</h2>
          <p>Everything you need for a comfortable stay</p>
        </div>
        <div className="container">
          <div className="row gy-4">
            {amenities.map((a, i) => (
              <div key={a.title} className="col-xl-3 col-md-6 d-flex" data-aos="fade-up" data-aos-delay={100 + (i % 4) * 100}>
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
          <h2>Rooms &amp; Rates</h2>
          <p>Simple, affordable pricing – no hidden charges</p>
        </div>
        <div className="container">
          <div className="row gy-4 justify-content-center">
            <div className="col-lg-5 col-md-8" data-aos="zoom-in" data-aos-delay="200">
              <div className="pricing-item featured">
                <h3>Standard Room</h3>
                <h4><sup>₹</sup>1200<span> / night</span></h4>
                <ul>
                  {roomIncludes.map((r) => (
                    <li key={r}><i className="bi bi-check"></i><span>{r}</span></li>
                  ))}
                </ul>
                <a href="tel:+918865832516" className="buy-btn">Call to Book</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="portfolio section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>Gallery</h2>
          <p>A glimpse of The Royal Orbit</p>
        </div>
        <div className="container">
          <div className="row gy-4" data-aos="fade-up" data-aos-delay="100">
            {gallery.map((n, i) => (
              <div key={n} className="col-lg-4 col-md-6 portfolio-item">
                <a href={`/assets/img/image-${n}.jpg`} className="glightbox" data-gallery="hotel-gallery" title={`The Royal Orbit – photo ${i + 1}`}>
                  <img src={`/assets/img/image-${n}.jpg`} alt={`The Royal Orbit – photo ${i + 1}`} className="img-fluid gallery-img" loading="lazy" width="500" height="375" />
                </a>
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
              <h3>Book Your Stay Today</h3>
              <p>Call us now to reserve your room at The Royal Orbit. Comfort, hospitality and great value – just ₹1200 per night.</p>
            </div>
            <div className="col-xl-3 cta-btn-container text-center">
              <a className="cta-btn align-middle" href="tel:+918865832516">Call Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="faq-2 section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers about staying at The Royal Orbit</p>
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="faq-container">
                {faqs.map(([q, a], i) => (
                  <div key={q} className={`faq-item${i === 0 ? ' faq-active' : ''}`} data-aos="fade-up" data-aos-delay={200 + i * 50}>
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
          <h2>Contact</h2>
          <p>Call or WhatsApp us to book your room</p>
        </div>
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-5">
              <div className="info-wrap">
                <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="200">
                  <i className="bi bi-geo-alt flex-shrink-0"></i>
                  <div>
                    <h3>Address</h3>
                    <p>Chabara Complex, Near Parsvnath Plaza, Court Road, Mission Compound</p>
                    <p>Saharanpur, Uttar Pradesh 247001</p>
                  </div>
                </div>
                <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="300">
                  <i className="bi bi-telephone flex-shrink-0"></i>
                  <div>
                    <h3>Call Us</h3>
                    <p><a href="tel:+918865832516">{PHONE_1}</a></p>
                    <p><a href="tel:+918923246999">{PHONE_2}</a></p>
                  </div>
                </div>
                <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="400">
                  <i className="bi bi-whatsapp flex-shrink-0"></i>
                  <div>
                    <h3>WhatsApp</h3>
                    <p><a href="https://wa.me/918865832516?text=Hello!%20I%20am%20interested%20in%20booking%20a%20room." target="_blank" rel="noopener noreferrer">Chat with us</a></p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <iframe
                className="contact-map"
                title="The Royal Orbit on Google Maps"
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
      <a
        className="whatsapp-float"
        href="https://wa.me/918865832516?text=Hello!%20I%20am%20interested%20in%20booking%20a%20room."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <i className="bi bi-whatsapp"></i>
        <span>Chat with Us</span>
      </a>
    </main>
  );
}
