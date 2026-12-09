import { profile } from '@/data/portfolio';

const NAV = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="site-header">
      <nav className="wrap" aria-label="Main">
        <a className="brand" href="#top">
          <span className="brand-mark chamfer" aria-hidden="true">RSA</span>
          {profile.name}
        </a>
        <div className="navlinks">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </div>
        <a className="btn btn-ghost chamfer" href={profile.resume} download>Résumé</a>
      </nav>
    </header>
  );
}
