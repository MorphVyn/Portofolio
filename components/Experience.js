import SectionHead from './SectionHead';
import { experience } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="h-exp">
      <SectionHead id="h-exp" title="Experience" />
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.title + e.org} className="tl-item">
            <p className="tl-date">{e.date}</p>
            <h3 className="tl-title">{e.title}</h3>
            <p className="tl-org">{e.org}</p>
            <ul className="tl-points">
              {e.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
