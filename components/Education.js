import SectionHead from './SectionHead';
import { education } from '@/data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="h-edu">
      <SectionHead id="h-edu" title="Education" />
      <div className="edu chamfer">
        <div>
          <h3 className="edu-school">{education.school}</h3>
          <p className="edu-degree">{education.degree}</p>
        </div>
        <p className="edu-date">{education.date}</p>
      </div>
    </section>
  );
}
