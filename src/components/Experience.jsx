import { experience } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <section id="experience">
      <Reveal className="head">
        <h2>Experience</h2>
        <p>Internship and professional roles in front-end and MERN stack development.</p>
      </Reveal>
      <div className="timeline">
        {experience.map((job, i) => (
          <Reveal as="article" className="card tl-item" index={i} key={job.role}>
            <div className="role-top">
              <h3>{job.role}</h3>
              <span className="when">{job.when}</span>
            </div>
            <p className="org">{job.org}</p>
            <ul className="pts">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
