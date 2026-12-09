import SectionHead from './SectionHead';
import { skills } from '@/data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="h-skills">
      <SectionHead id="h-skills" title="Skills" />
      <div className="skills">
        {skills.map((s) => (
          <div key={s.title} className="skill chamfer">
            <h3 className="skill-title">{s.title}</h3>
            <p className="skill-items">{s.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
