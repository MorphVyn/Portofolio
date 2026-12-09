import { profile } from '@/data/portfolio';

const NAV = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header>
      <nav className="wrap">
        <div className="logo"><a href="#home">{profile.name}</a></div>
        <div className="navlinks">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </div>
        <a className="btn-resume" href={profile.resume} download>Résumé ↓</a>
      </nav>
    </header>
  );
}
