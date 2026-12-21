import { useEffect } from 'react';
import { nav, profile } from './data.js';
import { useActiveSection, useTheme } from './hooks.js';
import Progress from './components/Progress.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';

const sectionIds = nav.map((n) => n.id);

export default function App() {
  const toggleTheme = useTheme();
  const active = useActiveSection(sectionIds);

  // Soft light that follows the pointer over cards.
  useEffect(() => {
    function onMove(e) {
      const t = e.target && e.target.closest ? e.target.closest('.card, .profile') : null;
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', `${e.clientX - r.left}px`);
      t.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
    document.addEventListener('pointermove', onMove);
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <>
      <Progress />
      <Header active={active} onToggleTheme={toggleTheme} />
      <div className="wrap" id="top">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
        <footer>© 2026 {profile.name}</footer>
      </div>
    </>
  );
}
