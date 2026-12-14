import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PawPrint } from 'lucide-react';
import scene from '../assets/backgrounds/intro-scene.webp';
import StarField from './StarField';

const DURATION = 3;                    // seconds after assets finish loading (first visit only)
const MAX_WAIT_MS = 5000;              // fallback so slow networks never trap the user

interface IntroScreenProps {
    onDone: () => void;
}

export default function IntroScreen({ onDone }: IntroScreenProps) {
  
    const [ready, setReady] = useState(false);

    // Wait for the background image and web fonts to load first
    useEffect(() => {
        let cancelled = false;

        const img = new Image();
        img.src = scene;

        const imageReady = img.decode
            ? img.decode().catch(() => {})                           // decode ensures it's ready to paint without flicker
            : new Promise<void>((resolve) => {
                  img.onload = () => resolve();
                  img.onerror = () => resolve();
              });

        const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
        const fallbackTimer = new Promise<void>((resolve) => setTimeout(resolve, MAX_WAIT_MS));

        // Start as soon as both image and fonts are ready, or when MAX_WAIT_MS expires
        Promise.race([Promise.all([imageReady, fontsReady]), fallbackTimer]).then(() => {
            if (!cancelled) setReady(true);
        });

        return () => {
            cancelled = true;
        };

    }, []);

    // Start the countdown timer and keyboard skip ONLY after `ready` is true
    useEffect(() => {
        if (!ready) return;

        const timer = window.setTimeout(onDone, DURATION * 1000);
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape' || e.key === 'Enter') onDone();
        };

        window.addEventListener('keydown', onKey);
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener('keydown', onKey);
        };
    }, [ready, onDone]);

    return (
        <motion.div
            role="dialog"
            aria-label="Welcome"
            className="fixed inset-0 z-50 overflow-hidden bg-night"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } }}
        >
            {/*the scene fills the whole screen and slowly settles*/}
            <motion.img
                src={scene}
                alt="Raghad’s mascot hugging her gray cat at a moonlit desk"
                className="absolute inset-0 h-full w-full object-cover object-[44%_50%] sm:object-center"
                initial={{ opacity: 0, scale: 1.14 }}
                animate={ready ? { opacity: 1, scale: 1.02 } : { opacity: 0, scale: 1.14 }}
                transition={{ opacity: { duration: 1.1 }, scale: { duration: DURATION + 1, ease: [0.22, 1, 0.36, 1] } }}
            />
            {/*darkens the edges and the bottom so the text stays readable*/}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_top,#100D16_4%,rgba(16,13,22,0.72)_26%,rgba(16,13,22,0.08)_58%,rgba(16,13,22,0.35)_100%)]"
            />
            <div aria-hidden="true" className="absolute inset-0 shadow-[inset_0_0_160px_40px_rgba(16,13,22,0.75)]" />

            {/*stars appear*/}
            <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.5, duration: 1.2 }}
            >
                <StarField count={45} seed="intro" position="absolute" />
            </motion.div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 px-6 pb-[max(4.5rem,10vh)]">
                
                {/*welcome message, word by word*/}
                <motion.p
                    className="text-center font-hand text-5xl font-bold leading-none text-cream drop-shadow-[0_2px_18px_rgba(16,13,22,0.9)] sm:text-7xl"
                    initial="hidden"
                    animate={ready ? 'show' : 'hidden'}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
                >
                    {['Welcome', 'to', 'my', 'Portfolio'].map((word) => (
                        <motion.span
                            key={word}
                            className="mr-[0.25em] inline-block"
                            variants={{
                                hidden: { opacity: 0, y: 22, rotate: -4 },
                                show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                            }}
                        >
                            {word}
                        </motion.span>
                    ))}
    
                </motion.p>

                <motion.figure
                    className="max-w-xl text-center"
                    initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                    animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 8, filter: 'blur(4px)' }}
                    transition={{ delay: 0.8, duration: 0.7 }}
                >
                    <blockquote className="font-serif text-lg italic leading-snug text-cream/90 drop-shadow-[0_2px_12px_rgba(16,13,22,0.9)] sm:text-2xl">
                        “For a dreamer is one who can only find his way by moonlight.”
                    </blockquote>
                    <figcaption className="mt-2 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-rose/80">
                        Oscar Wilde
                    </figcaption>
                </motion.figure>

                {/*glowing loading indicator*/}
                <motion.div
                    className="mt-1 flex items-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={ready ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                >
                    <div
                        className="h-2.5 w-56 overflow-hidden rounded-full border border-cream/70 bg-night/40 sm:w-80"
                        role="progressbar"
                        aria-label="Loading"
                    >
                        <motion.div
                            className="h-full origin-left rounded-full bg-cream shadow-[0_0_16px_rgba(244,223,209,0.9)]"
                            initial={{ scaleX: 0 }}
                            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
                            transition={{ delay: 0.6, duration: DURATION - 0.8, ease: 'linear' }}
                        />
                    </div>
                    <PawPrint className="anim-wave h-5 w-5 text-cream" aria-hidden="true" />
                </motion.div>
            </div>

            <button
                type="button"
                onClick={onDone}
                className="absolute bottom-6 right-6 z-10 rounded-full border border-lavender/50 bg-night/70 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cream/80 backdrop-blur-sm transition hover:border-rose hover:text-cream"
            >
               Skip intro
            </button>
        </motion.div>
    );
}