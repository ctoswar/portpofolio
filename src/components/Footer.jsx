import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">
            <span className="logo-co">CO</span>
            <span className="logo-digital">digital</span>
          </span>
          <p className="footer-tagline">Co-Built. Co-Designed. Co-Digital.</p>
        </div>
        <nav className="footer-nav">
          <div className="footer-nav-col">
            <p className="footer-nav-heading">Navigate</p>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-nav-col">
            <p className="footer-nav-heading">Connect</p>
            <a href="#footer">Facebook</a>
            <a href="#footer">Instagram</a>
            <a href="#footer">Behance</a>
            <a href="#footer">LinkedIn</a>
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>© {year} COdigital. All rights reserved.</p>
        <p>Made with 💚 in the Philippines</p>
      </div>
    </footer>
  );
}
