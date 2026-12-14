import { memo, useMemo, type CSSProperties } from 'react';
import { seeded } from '../utils/seeded';
import { Sparkle } from './Decor';

interface StarFieldProps {
  count?: number;
  seed?: string;
  /** "fixed" covers the viewport behind the page, "absolute" fills its parent. */
  position?: 'fixed' | 'absolute';
}

/** Twinkling stars drawn with plain CSS animations — no JavaScript runs per frame. */
function StarField({ count = 70, seed = 'night', position = 'fixed' }: StarFieldProps) {
  const stars = useMemo(() => {
    const rand = seeded(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: rand() * 100,
      top: rand() * 100,
      size: 1 + rand() * 2,
      delay: rand() * 6,
      dur: 3 + rand() * 4,
      sparkle: i % 9 === 0,
    }));
  }, [count, seed]);

  return (
    <div aria-hidden="true" className={`${position} inset-0 overflow-hidden pointer-events-none`}>
      {stars.map((s) => {
        const style = {
          left: `${s.left}%`,
          top: `${s.top}%`,
          '--delay': `${s.delay}s`,
          '--dur': `${s.dur}s`,
        } as CSSProperties;
        // Every other star is hidden on small screens to keep mobile calm and light.
        const mobile = s.id % 2 ? 'hidden sm:block' : '';
        return s.sparkle ? (
          <Sparkle key={s.id} className={`star absolute h-3 w-3 text-cream ${mobile}`} style={style} />
        ) : (
          <span
            key={s.id}
            className={`star absolute rounded-full bg-cream ${mobile}`}
            style={{ ...style, width: s.size, height: s.size }}
          />
        );
      })}
    </div>
  );
}

export default memo(StarField);
