import ParticleField from './ParticleField';
import './About.css';

const STATS = [
  { value: '10+', label: 'Projects Delivered' },
  { value: '2',   label: 'Passionate Creators' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '1 yr', label: 'Building Together' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-visual">
        <ParticleField density={12} />
        <div className="about-logo-big">
          <span>CO</span>
          <span>digital</span>
        </div>
      </div>

      <div className="about-content">
        <p className="section-label">About Us</p>
        <h2 className="section-title">
          Small team.<br />
          <em>Big impact.</em>
        </h2>

        <p className="about-text">
          We're two creatives who believe great websites aren't built in isolation —
          they're built <strong>with you</strong>. COdigital was founded on the idea
          that collaboration is the secret ingredient to truly excellent digital work.
        </p>
        <p className="about-text">
          One of us lives and breathes design. The other eats code for breakfast.
          Together, we cover every angle of your project — from the first sketch
          to the final launch and beyond.
        </p>

        <div className="about-stats">
          {STATS.map(stat => (
            <div className="stat-item" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="team-cards">
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'var(--green-deep)' }}>
              <span>RB</span>
            </div>
            <div>
              <p className="team-name">Rubs B.</p>
              <p className="team-role">Design Lead</p>
            </div>
          </div>
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'var(--green-mid)' }}>
              <span>DC</span>
            </div>
            <div>
              <p className="team-name">Duncan C.</p>
              <p className="team-role">Dev Lead</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
