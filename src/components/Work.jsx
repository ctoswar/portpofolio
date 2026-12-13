import { motion } from 'motion/react';
import { Coffee, LockKeyhole, MessageCircle, ReceiptText, Trophy } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import './Work.css';

const PROJECTS = [
  {
    id: '01',
    title: 'Erlbrew POS',
    desc: 'Tablet point of sale for Erlbrew Café with a kitchen board, inventory, payroll and a customer loyalty app.',
    Icon: ReceiptText,
    github: 'https://github.com/ctoswar/erlbrew-pos',
    tech: ['React', 'TypeScript', 'Express', 'MySQL', 'Rust', 'Flutter'],
  },
  {
    id: '02',
    title: 'Erlbrew Messenger Bot',
    desc: 'Chatbot that answers café questions, takes event bookings and prices orders from the live POS menu.',
    Icon: MessageCircle,
    github: 'https://github.com/ctoswar/erlbrew-bot',
    tech: ['Python', 'FastAPI', 'Ollama', 'SQLite', 'Docker'],
  },
  {
    id: '03',
    title: 'Sidelines',
    desc: 'Pickleball tournament app with scheduling, live scoring, standings and QR court assignments.',
    Icon: Trophy,
    github: 'https://github.com/ctoswar/sidelines',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle'],
  },
  {
    id: '04',
    title: 'Erlbrew Café Website',
    desc: 'Japanese-inspired café website with a full menu and a gallery admin panel.',
    Icon: Coffee,
    github: 'https://github.com/ctoswar/erlbrewcafewebsite',
    tech: ['React', 'Vite', 'Tailwind', 'Node.js', 'MySQL'],
  },
  {
    id: '05',
    title: 'Cryptography System',
    desc: 'A co-authored thesis cipher rebuilt with AES-256-CTR and HMAC-SHA256, with a web UI and CLI. Educational project.',
    Icon: LockKeyhole,
    github: 'https://github.com/ctoswar/cryptography-system-main',
    tech: ['Python', 'Flask', 'AES', 'HMAC'],
  },
];

const iconMotion = {
  whileHover: { y: -3, rotate: -7 },
  whileFocus: { y: -3, rotate: -7 },
  transition: { type: 'spring', stiffness: 360, damping: 16 },
};

export default function Work() {
  return (
    <section id="work" className="work">
      <div className="work-header">
        <p className="section-label">A few things we’ve made</p>
        <h2 className="section-title">Selected <em>work</em></h2>
        <p className="work-sub">Small teams, real problems, carefully made software.</p>
      </div>

      <div className="projects-list">
        {PROJECTS.map(({ id, title, desc, Icon, github, tech }) => (
          <article className="project-row" key={id}>
            <div className="project-meta">
              <span className="project-num">{id}</span>
              <motion.span {...iconMotion} className="project-icon icon-motion">
                <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
              </motion.span>
            </div>

            <div className="project-info">
              <h3 className="project-title">{title}</h3>
              <p className="project-desc">{desc}</p>
              <div className="project-tech" aria-label="Technologies used">
                {tech.map((technology) => (
                  <span className="tech-badge" key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-link"
              aria-label={`View ${title} on GitHub (opens in a new tab)`}
            >
              <SiGithub aria-hidden="true" />
              <span>View repository</span>
            </a>
          </article>
        ))}
      </div>

      <div className="work-cta">
        <a
          href="https://github.com/ctoswar"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          View all on GitHub <SiGithub aria-hidden="true" />
        </a>
        <a href="#contact" className="btn-ghost">Start your project</a>
      </div>
    </section>
  );
}
