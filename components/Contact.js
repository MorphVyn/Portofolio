import { contact, profile } from '@/data/portfolio';

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <h2 className="contact-title">{contact.title}</h2>
            <p className="contact-sub">{contact.subtitle}</p>
          </div>
          <div className="channels">
            {contact.links.map((l) => {
              const external = l.href.startsWith('http');
              return (
                <a
                  key={l.method}
                  className="channel chamfer"
                  href={l.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="channel-method">{l.method}</span>
                  <span className="channel-value">{l.value}</span>
                </a>
              );
            })}
          </div>
        </div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
