import './Marquee.css';

const ITEMS = [
  'Web Design',
  'Development',
  'Brand Strategy',
  'UI / UX',
  'E-Commerce',
  'Landing Pages',
  'Digital Identity',
  'React Apps',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span className="marquee-entry" key={`${item}-${i}`}>
            <span className="marquee-item">{item}</span>
            <span className="marquee-dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
