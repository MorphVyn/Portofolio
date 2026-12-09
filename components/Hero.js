import { Fragment } from 'react';
import Reveal from './Reveal';
import { profile, capabilities } from '@/data/portfolio';

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'];

// "*teks*" -> <em>teks</em>
function withEmphasis(text) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part
  );
}

export default function Hero() {
  return (
    <Reveal id="home" className="hero">
      <span className="label">About Me</span>
      <h1 className="name">
        {profile.nameLines.map((line, i) => (
          <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>
        ))}
      </h1>
      {profile.intro.map((p, i) => (
        <p key={i} className="role-line">{withEmphasis(p)}</p>
      ))}
      <div className="cta-row">
        <a className="btn btn-primary" href={profile.resume} download>Download résumé</a>
        <a className="btn btn-ghost" href="#projects">View projects</a>
        <a className="btn btn-ghost" href="#contact">Get in touch</a>
      </div>

      <div className="capabilities">
        {capabilities.map((c, i) => (
          <div key={c.name} className="cap-row">
            <div className="cap-num"><em>{ROMAN[i]}.</em></div>
            <div>
              <div className="cap-name">{c.name}</div>
              <div className="cap-stack">{c.stack}</div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
