export default function Header() {
  return (
<header id="header" className="header d-flex align-items-center fixed-top"><div className="container-fluid container-xl position-relative d-flex align-items-center"><a className="logo d-flex align-items-center me-auto" href="/"><h1 className="sitename">The Royal Orbit</h1></a><nav id="navmenu" className="navmenu"><ul><li><a className="active" href="#hero">Home</a></li><li><a href="#about">About</a></li><li><a href="#services">Services</a></li><li><a href="#portfolio">Portfolio</a></li><li><a href="#team">Team</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#contact">Contact</a></li></ul><i className="mobile-nav-toggle d-xl-none bi bi-list"></i></nav><a className="btn-getstarted" href="#about">Get Started</a></div></header>
  );
}
