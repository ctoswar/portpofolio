import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import './Services.css';

const SERVICES = [
  {
    number: '01',
    title: 'Website Design & Build',
    desc: 'From concept to launch — we design and develop fast, beautiful, responsive websites that represent your brand perfectly.',
    tags: ['UI Design', 'React', 'CMS Integration'],
  },
  {
    number: '02',
    title: 'Brand & Visual Identity',
    desc: 'Logos, color systems, typography, and brand guidelines. We craft a cohesive visual language that makes you unforgettable.',
    tags: ['Logo Design', 'Style Guide', 'Color Strategy'],
  },
  {
    number: '03',
    title: 'Landing Page & Campaign',
    desc: 'High-converting, purpose-built landing pages for product launches, events, and marketing campaigns.',
    tags: ['Copywriting', 'Conversion UX', 'Analytics'],
  },
  {
    number: '04',
    title: 'E-Commerce Stores',
    desc: 'Online stores built to sell. Smooth checkout flows, product showcases, and mobile-first shopping experiences.',
    tags: ['Shopify', 'WooCommerce', 'Payment Integration'],
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="services-header">
        <p className="section-label">What We Do</p>
        <h2 className="section-title">
          Every project is a<br />
          <em>collaboration</em>
        </h2>
      </div>

      <div className="services-grid">
        {SERVICES.map((s) => (
          <div className="service-card" key={s.number}>
            <span className="service-num">{s.number}</span>
            <h3 className="service-title">{s.title}</h3>
            <p className="service-desc">{s.desc}</p>
            <div className="service-tags">
              {s.tags.map(tag => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
            <motion.span
              whileHover={{ x: 4, y: -3 }}
              whileFocus={{ x: 4, y: -3 }}
              transition={{ type: 'spring', stiffness: 360, damping: 16 }}
              className="service-arrow icon-motion"
              aria-hidden="true"
            >
              <ArrowUpRight size={22} strokeWidth={1.7} />
            </motion.span>
          </div>
        ))}
      </div>
    </section>
  );
}
