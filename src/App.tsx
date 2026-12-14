import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import IntroScreen from './components/IntroScreen';
import Home from './pages/Home';

const SEEN_KEY = 'intro-seen';

/** The intro plays on the first visit only (and never for reduced-motion users). */
function shouldShowIntro(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return localStorage.getItem(SEEN_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const finishIntro = useCallback(() => {
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode: the intro simply plays again next time */
    }
    setShowIntro(false);
  }, []);

  useEffect(() => {
    if (showIntro && 'scrollRestoration' in history) history.scrollRestoration = 'manual';
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{showIntro && <IntroScreen key="intro" onDone={finishIntro} />}</AnimatePresence>
      <Home introDone={!showIntro} />
    </MotionConfig>
  );
}
