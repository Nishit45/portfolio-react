import { useEffect, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Light/dark toggle. The choice is remembered in this browser. */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('np-theme');
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    if (!theme) return;
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('np-theme', theme);
    } catch (e) {
      /* storage can be blocked */
    }
  }, [theme]);

  return function toggle() {
    const dark = theme
      ? theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(dark ? 'light' : 'dark');
  };
}

/** Types and deletes through a list of words. `words` must be a stable array. */
export function useTyping(words) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let w = 0;
    let i = words[0].length;
    let deleting = true;
    let timer;

    function tick() {
      if (deleting) {
        i -= 1;
        setText(words[w].slice(0, i));
        if (i <= 0) {
          deleting = false;
          w = (w + 1) % words.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 35);
      } else {
        i += 1;
        setText(words[w].slice(0, i));
        if (i >= words[w].length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 70);
      }
    }

    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [words]);

  return text;
}

/** Returns the id of the section currently in view. */
export function useActiveSection(ids) {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);

  return active;
}
