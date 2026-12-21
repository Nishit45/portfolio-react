import { skills } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Skills() {
  return (
    <section id="skills">
      <Reveal className="head">
        <h2>Skills</h2>
        <p>Tools and technologies I work with.</p>
      </Reveal>
      <div className="skills">
        {skills.map((s, i) => (
          <Reveal className="card" index={i} key={s.group}>
            <h3>{s.group}</h3>
            <div className="chips">
              {s.items.map((it) => (
                <span className="chip" key={it}>{it}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
