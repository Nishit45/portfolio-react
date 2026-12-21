import { nav, profile } from '../data.js';

export default function Header({ active, onToggleTheme }) {
  return (
    <header className="bar">
      <div className="bar-in">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">NP</span>
          <span className="name">{profile.name}</span>
        </a>
        <nav className="nav" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <button className="theme-btn" type="button" onClick={onToggleTheme}>
          Theme
        </button>
      </div>
    </header>
  );
}
