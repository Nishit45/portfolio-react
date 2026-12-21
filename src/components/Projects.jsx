import { projects } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Projects() {
  return (
    <section id="projects">
      <Reveal className="head">
        <h2>Projects</h2>
        <p>Selected work across logistics, automotive and education.</p>
      </Reveal>
      <div className="projects">
        {projects.map((p, i) => (
          <Reveal as="article" className={`card proj${p.wide ? ' wide' : ''}`} index={i} key={p.name}>
            <span className="tag-top">{p.kind}</span>
            <h3>{p.name}</h3>
            <p>{p.about}</p>
            {p.points && (
              <ul className="pts">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            <div className="tags">
              {p.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            {p.repo && (
              <a className="repo" href={p.repo} target="_blank" rel="noopener noreferrer">
                View on GitHub →
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
