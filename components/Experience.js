import Reveal from './Reveal';
import SectionHead from './SectionHead';
import { experience } from '@/data/portfolio';

export default function Experience() {
  return (
    <Reveal id="experience">
      <SectionHead label="Work Log" title="Experience" />
      <div className="changelog">
        {experience.map((e) => (
          <div key={e.title + e.org} className="log-entry">
            <div className="log-date">{e.date}</div>
            <div>
              <div className="log-title">{e.title}</div>
              <div className="log-org">{e.org}</div>
              <ul className="log-list">
                {e.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
