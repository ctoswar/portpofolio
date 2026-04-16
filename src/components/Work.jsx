import { useState } from 'react';
import './Work.css';

const PROJECTS = [
  {
    id: 1,
    title: 'Hospital Appointment Scheduler',
    category: 'Full Stack App',
    year: '2024',
    desc: 'A web-based hospital appointment scheduling system that streamlines patient booking, reduces wait times, and optimizes doctor availability management.',
    color: '#1a4a3a',
    accent: '#39ff88',
    emoji: '🏥',
    github: 'https://github.com/ctoswar/Hospital-Appoinment-Scheduler',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 2,
    title: 'De Veritate',
    category: 'Web Application',
    year: '2024',
    desc: 'A truth-seeking platform — built to explore, verify, and present information with clarity and integrity at its core.',
    color: '#2d7a5f',
    accent: '#a8edcb',
    emoji: '🔍',
    github: 'https://github.com/ctoswar/DE-VERITATE',
    tech: ['React', 'Node.js', 'Database'],
  },
  {
    id: 3,
    title: 'Attendance Record — RPI4',
    category: 'IoT System',
    year: '2023',
    desc: 'A Raspberry Pi 4 powered attendance tracking system using hardware integration for real-time employee or student attendance logging.',
    color: '#3ecf8e',
    accent: '#1a4a3a',
    emoji: '📡',
    github: 'https://github.com/ctoswar/attendance-record-using-RPI4',
    tech: ['Python', 'Raspberry Pi', 'IoT'],
  },
  {
    id: 4,
    title: 'Encrypt Application',
    category: 'Security App',
    year: '2023',
    desc: 'A data encryption application that secures sensitive information using cryptographic algorithms — built for privacy-first workflows.',
    color: '#111614',
    accent: '#3ecf8e',
    emoji: '🔒',
    github: 'https://github.com/ctoswar/encryptApplication',
    tech: ['Encryption', 'Security', 'App Dev'],
  },
];

export default function Work() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="work" className="work">
      <div className="work-header">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">
          Selected <em>work</em>
        </h2>
        <p className="work-sub">Real projects. Real code. View them all on GitHub.</p>
      </div>

      <div className="projects-list">
        {PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className={`project-row ${hovered === proj.id ? 'active' : ''}`}
            onMouseEnter={() => setHovered(proj.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="project-meta">
              <span className="project-num">0{proj.id}</span>
              <span className="project-cat">{proj.category}</span>
            </div>

            <div className="project-info">
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-tech">
                {proj.tech.map(t => (
                  <span className="tech-badge" key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="project-right">
              <div
                className="project-preview"
                style={{ background: proj.color }}
              >
                <span style={{ fontSize: '2.2rem' }}>{proj.emoji}</span>
                <div className="preview-dot" style={{ background: proj.accent }} />
              </div>
              <div className="project-links">
                <span className="project-year">{proj.year}</span>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-link"
                  title="View on GitHub"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="work-cta">
        <a
          href="https://github.com/ctoswar"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          View All on GitHub →
        </a>
        <a href="#contact" className="btn-ghost">Start Your Project</a>
      </div>
    </section>
  );
}
