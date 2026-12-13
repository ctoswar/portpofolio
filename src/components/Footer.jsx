import './Footer.css';
import { SiBehance, SiFacebook, SiInstagram, SiLinkedin } from 'react-icons/si';

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/Duncan123Delacruz/', Icon: SiFacebook },
  { label: 'Instagram', href: 'https://www.instagram.com/delacruzduncan/', Icon: SiInstagram },
  { label: 'Behance', href: 'https://www.behance.net/', Icon: SiBehance },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: SiLinkedin },
];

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
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>© {year} COdigital. All rights reserved.</p>
        <p>Made in the Philippines</p>
      </div>
    </footer>
  );
}
