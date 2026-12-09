import Crest from './Crest';
import Icon from './Icon';
import { profile, capabilities } from '@/data/portfolio';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div>
        <p className="availability"><span className="lamp" aria-hidden="true" />{profile.availability}</p>
        <h1 className="hero-name" id="hero-name">
          {profile.nameLines.map((line) => <span key={line}>{line}</span>)}
        </h1>
        <div className="hero-intro">
          {profile.intro.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="cta-row">
          <a className="btn btn-primary chamfer" href="#projects">See my projects</a>
          <a className="btn btn-ghost chamfer" href={profile.resume} download>
            <Icon name="download" />Download résumé
          </a>
        </div>
      </div>

      <Crest />

      <ul className="loadout" aria-label="What I work on">
        {capabilities.map((c) => (
          <li key={c.name} className="slot chamfer">
            <span className="slot-icon"><Icon name={c.icon} /></span>
            <div className="slot-name">{c.name}</div>
            <div className="slot-stack">{c.stack}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
