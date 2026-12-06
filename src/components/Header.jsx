export default function Header() {
  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl position-relative d-flex align-items-center">
        <a className="logo d-flex align-items-center me-auto" href="/">
          <h1 className="sitename">The Royal Orbit</h1>
        </a>
        <nav id="navmenu" className="navmenu">
          <ul>
            <li><a className="active" href="#hero">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#amenities">Amenities</a></li>
            <li><a href="#rooms">Rooms</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>
        <a className="btn-getstarted" href="tel:+918865832516">Book Now</a>
      </div>
    </header>
  );
}
