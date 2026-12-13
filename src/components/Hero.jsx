import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Plus, Sparkles } from 'lucide-react';
import ParticleField from './ParticleField';
import './Hero.css';

const iconMotion = {
  whileHover: { y: -3, rotate: -8 },
  whileFocus: { y: -3, rotate: -8 },
  transition: { type: 'spring', stiffness: 360, damping: 16 },
};

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <ParticleField density={18} />

      <div className="hero-layout">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="eyebrow-dot" />
            Independent creative studio · Philippines
          </p>

          <h1 className="hero-headline">
            <span className="headline-co">CO.</span>
            <span className="headline-divider" />
            <span className="headline-digital">digital</span>
          </h1>

          <p className="hero-tagline">Co-built. Co-designed. Co-digital.</p>
          <p className="hero-sub">
            A two-person studio building thoughtful digital experiences, side by
            side with the people who know their business best.
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn-primary">
              Explore our work
              <motion.span {...iconMotion} className="icon-motion">
                <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
              </motion.span>
            </a>
            <a href="#contact" className="btn-ghost">Start a conversation</a>
          </div>
        </div>

        <div className="hero-showcase" aria-label="Erlbrew POS project preview">
          <div className="showcase-caption">
            <span>Selected work / 01</span>
            <span>Hospitality · Point of sale</span>
          </div>
          <div className="pos-window">
            <div className="pos-topbar">
              <span className="pos-brand"><span className="pos-brand-mark">E</span> erlbrew</span>
              <span className="pos-topbar-label">Counter · Main branch</span>
              <span className="pos-status"><span className="pos-status-dot" /> Live</span>
            </div>
            <div className="pos-content">
              <div className="pos-sidebar">
                <span className="pos-sidebar-active">
                  <motion.span {...iconMotion} className="icon-motion">
                    <Plus size={15} strokeWidth={2} aria-hidden="true" />
                  </motion.span>
                  Orders
                </span>
                <span>Kitchen board</span>
                <span>Inventory</span>
                <span>Payroll</span>
                <span>Loyalty</span>
              </div>
              <div className="pos-order">
                <div className="pos-order-heading">
                  <div><span className="pos-kicker">Erlbrew Café</span><strong>Tools for the whole café</strong></div>
                </div>
                <div className="pos-modules">
                  {['Kitchen board', 'Inventory', 'Payroll', 'Customer loyalty'].map((module) => (
                    <div className="pos-module" key={module}>
                      <span className="module-mark" />
                      <strong>{module}</strong>
                      <span className="module-lines"><i /><i /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="showcase-note">
            <span>Built for the rhythm of a café.</span>
            <motion.span {...iconMotion} className="icon-motion">
              <Sparkles size={16} strokeWidth={1.6} aria-hidden="true" />
            </motion.span>
          </div>
        </div>
      </div>

      <a href="#work" className="hero-scroll" aria-label="Scroll to selected work">
        <span className="scroll-line" />
        <span>Scroll to explore</span>
        <motion.span {...iconMotion} className="icon-motion">
          <ArrowDownRight size={16} strokeWidth={1.7} aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  );
}
