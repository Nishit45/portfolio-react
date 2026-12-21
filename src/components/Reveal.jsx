import { useEffect, useRef, useState } from 'react';

/**
 * Slides its content up when it scrolls into view.
 * Only position animates, so the text is always visible.
 */
export default function Reveal({ as: Tag = 'div', className = '', index = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShown(true);
      setSettled(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return undefined;
    const t = setTimeout(() => setSettled(true), 900);
    return () => clearTimeout(t);
  }, [shown]);

  const style = settled ? undefined : { transitionDelay: `${Math.min(index, 5) * 70}ms` };

  return (
    <Tag ref={ref} className={`${className} rv${shown ? ' in' : ''}`.trim()} style={style} {...rest}>
      {children}
    </Tag>
  );
}
