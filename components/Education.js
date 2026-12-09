import Reveal from './Reveal';
import SectionHead from './SectionHead';
import { education } from '@/data/portfolio';

export default function Education() {
  return (
    <Reveal id="education">
      <SectionHead label="Academic" title="Education" />
      <div className="edu-strip">
        <div>
          <div className="name">{education.school}</div>
          <div className="sub">{education.degree}</div>
        </div>
        <div className="date">{education.date}</div>
      </div>
    </Reveal>
  );
}
