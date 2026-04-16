import ParticleField from './ParticleField';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <ParticleField density={80} />

      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="eyebrow-dot" />
          Two humans. Infinite possibilities.
        </p>

        <h1 className="hero-headline">
          <span className="headline-co">CO.</span>
          <span className="headline-divider" />
          <span className="headline-digital">digital</span>
        </h1>

        <p className="hero-tagline">
          Co-Built&nbsp;&nbsp; Co-Designed&nbsp;&nbsp; Co-Digital
        </p>

        <p className="hero-sub">
          We're a boutique two-person studio that builds websites
          tailored to your vision — with you every step of the way.
        </p>

        <div className="hero-actions">
          <a href="#work" className="btn-primary">View Our Work</a>
          <a href="#contact" className="btn-ghost">Start a Project →</a>
        </div>
      </div>

      <div className="hero-badge">
        <div className="badge-ring">
          <svg viewBox="0 0 200 200" className="badge-text-svg" aria-hidden="true">
            <defs>
              <path id="circle" d="M 100,100 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
            </defs>
            <text fontSize="15" fill="currentColor" letterSpacing="8">
              <textPath href="#circle">
                CO-BUILT • CO-DESIGNED • CO-DIGITAL •
              </textPath>
            </text>
          </svg>
          <span className="badge-center">✦</span>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}
