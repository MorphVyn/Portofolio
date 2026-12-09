import Reveal from './Reveal';
import { contact, profile } from '@/data/portfolio';

export default function Contact() {
  return (
    <Reveal as="footer" id="contact">
      <div className="wrap">
        <div className="contact-title">{contact.title}</div>
        <p className="contact-sub">{contact.subtitle}</p>
        <div className="endpoints">
          {contact.links.map((l) => {
            const external = l.href.startsWith('http');
            return (
              <a
                key={l.method}
                className="endpoint"
                href={l.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="method">{l.method}</span>
                <span className="val">{l.value}</span>
              </a>
            );
          })}
        </div>
        <div className="copyright">© {new Date().getFullYear()} {profile.name}</div>
      </div>
    </Reveal>
  );
}
