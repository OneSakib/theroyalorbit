export default function Footer() {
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
                <p>Chabara Complex, Near Parsvnath Plaza, Court Road,</p>
                <p>Mission Compound, Saharanpur, Uttar Pradesh 247001</p>
                <p className="mt-3"><strong>Phone:</strong> <a href="tel:+918865832516">+91-8865832516</a>, <a href="tel:+918923246999">+91-8923246999</a></p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><i className="bi bi-chevron-right"></i> <a href="#about">About</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#amenities">Amenities</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#rooms">Rooms</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#gallery">Gallery</a></li>
                <li><i className="bi bi-chevron-right"></i> <a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div className="col-lg-4 col-md-6 footer-links">
              <h4>Book Your Stay</h4>
              <p>Call or WhatsApp us to reserve a room. Our team is available 24/7.</p>
              <div className="social-links d-flex">
                <a href="tel:+918865832516" aria-label="Call us"><i className="bi bi-telephone"></i></a>
                <a href="https://wa.me/918865832516" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="bi bi-whatsapp"></i></a>
              </div>
            </div>
          </div>
        </div>
        <div className="container copyright text-center mt-4">
          <p>© <span>Copyright</span> <strong className="px-1 sitename">The Royal Orbit</strong> <span>All Rights Reserved</span></p>
          <div className="credits">
            Website designed &amp; developed by{' '}
            <a href="https://www.linkedin.com/in/sakib-malik/" target="_blank" rel="noopener noreferrer">
              <i className="bi bi-linkedin"></i> Sakib Malik
            </a>
          </div>
        </div>
      </footer>
      <a id="scroll-top" className="scroll-top d-flex align-items-center justify-content-center" href="#" aria-label="Back to top">
        <i className="bi bi-arrow-up-short"></i>
      </a>
    </>
  );
}
