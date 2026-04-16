import './Process.css';

const STEPS = [
  {
    num: '01',
    title: 'Discovery Call',
    desc: 'We start by understanding you — your goals, your audience, your style. No templates, no guesswork.',
  },
  {
    num: '02',
    title: 'Design & Concept',
    desc: 'We craft wireframes and visual mockups that reflect your brand identity before writing a single line of code.',
  },
  {
    num: '03',
    title: 'Build & Develop',
    desc: 'Your site comes to life — fast, responsive, pixel-perfect. We keep you updated at every milestone.',
  },
  {
    num: '04',
    title: 'Launch & Beyond',
    desc: 'We go live together and stay around. Revisions, updates, and ongoing support — we\'ve got your back.',
  },
];

export default function Process() {
  return (
    <section className="process">
      <div className="process-header">
        <p className="section-label">How We Work</p>
        <h2 className="section-title">
          Our <em>process</em>
        </h2>
      </div>

      <div className="process-steps">
        {STEPS.map((step, i) => (
          <div className="process-step" key={step.num}>
            <div className="step-connector">
              <div className="step-circle">
                <span>{step.num}</span>
              </div>
              {i < STEPS.length - 1 && <div className="step-line" />}
            </div>
            <div className="step-content">
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
