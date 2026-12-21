import { useEffect, useRef } from 'react';

/** Thin bar at the top that fills as the page scrolls. */
export default function Progress() {
  const ref = useRef(null);

  useEffect(() => {
    function update() {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const y = window.pageYOffset || h.scrollTop || 0;
      if (ref.current) {
        ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <div className="progress" ref={ref} aria-hidden="true" />;
}
