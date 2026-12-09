import Reveal from './Reveal';
import SectionHead from './SectionHead';
import { skills } from '@/data/portfolio';

export default function Skills() {
  return (
    <Reveal id="skills">
      <SectionHead label="Tech Stack" title="Skills" />
      <div className="skillgrid">
        {skills.map((s) => (
          <div key={s.title} className="skill-row">
            <div className="skill-row-title">{s.title}</div>
            <div className="skill-row-items">{s.items}</div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
