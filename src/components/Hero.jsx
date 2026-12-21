import { links, profile, typingWords } from '../data.js';
import { useTyping } from '../hooks.js';

export default function Hero() {
  const typed = useTyping(typingWords);

  return (
    <div className="hero">
      <div>
        <span className="eyebrow">{profile.eyebrow}</span>
        <h1>{profile.name}</h1>
        <p className="title">
          <span aria-label={profile.title}>{typed}</span>
          <span className="caret" aria-hidden="true" />
        </p>
        <p className="intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn" href="#contact">Contact me</a>
          <a className="btn ghost" href="#projects">View projects</a>
          <a className="btn ghost" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn ghost" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <aside className="profile" aria-label="Profile summary">
        <h2>Profile</h2>
        {profile.facts.map((f) => (
          <div className="fact" key={f.k}>
            <span className="k">{f.k}</span>
            <span className="v">{f.v}</span>
          </div>
        ))}
      </aside>
    </div>
  );
}
