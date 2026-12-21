import { education } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Education() {
  return (
    <section id="education">
      <Reveal className="head">
        <h2>Education</h2>
        <p>Academic background, certification and languages.</p>
      </Reveal>
      <div className="edu">
        {education.map((e, i) => (
          <Reveal className="card" index={i} key={e.k}>
            <span className="k">{e.k}</span>
            <h3>{e.title}</h3>
            <p>{e.sub}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
