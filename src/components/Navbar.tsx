import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Star, X } from 'lucide-react';
import bow from '../assets/about/bow.webp';
import { personal } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

const sectionIds = sections.map((s) => s.id);

export default function Navbar() {
    const active = useActiveSection(sectionIds);
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pendingTarget = useRef<string | null>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:pt-5">
          
            {/*On desktop, a floating pill*/}
            <nav
                aria-label="Main"
                className={`mx-auto hidden w-fit items-center gap-2 rounded-full border border-lavender/30 px-3 py-1.5 transition-colors duration-500 md:flex 2xl:px-4 2xl:py-2 ${
                  scrolled ? 'bg-night/85 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md' : 'bg-night/35 backdrop-blur-sm'
                }`}
            >
                <a href="#home" aria-label={`${personal.name} — home`} className="mr-4 grid h-11 w-14 place-items-center rounded-full transition-transform duration-500">
                    <img src={bow} alt="" className="w-10" />
                </a>

                <ul className="flex items-center">
                    {sections.map((s) => {
                        const isActive = active === s.id;
                        return (
                            <li key={s.id}>
                                <a
                                    href={`#${s.id}`}
                                    aria-current={isActive ? 'true' : undefined}
                                    className={`relative flex items-center gap-1.5 px-4 py-2 font-serif text-lg font-semibold transition-colors duration-300 lg:px-5 2xl:px-6 2xl:text-xl ${
                                      isActive ? 'text-cream' : 'text-cream/75 hover:text-cream'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span layoutId="nav-star" transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
                                            <Star size={13} className="fill-rose text-rose" aria-hidden="true" />
                                        </motion.span>
                                    )}
                                    {s.label}
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-line"
                                            className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-rose"
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/*On mobile, a compact bar with a menu*/}
            <div
                className={`rounded-3xl border border-lavender/30 md:hidden ${open || scrolled ? 'bg-night/90 backdrop-blur-md' : 'bg-night/40 backdrop-blur-sm'}`}
            >
                <div className="flex h-14 items-center justify-between pl-3 pr-2">
                    <a href="#home" className="flex items-center gap-2" aria-label={`${personal.name} — home`}>
                        <img src={bow} alt="" className="w-9" />
                        <span className="font-serif text-xl font-semibold text-cream">{personal.firstName}</span>
                    </a>
                    <button
                        type="button"
                        className="icon-btn h-10 w-10"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <AnimatePresence
                    onExitComplete={() => {
                        const id = pendingTarget.current;
                        pendingTarget.current = null;
                        if (!id) return;
                        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                        history.replaceState(null, '', `#${id}`);
                    }}
                >
                    {open && (
                      <motion.ul
                          id="mobile-menu"
                          className="overflow-hidden px-4"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}  
                      >
                          {sections.map((s) => (
                              <li key={s.id}>
                                  <a
                                      href={`#${s.id}`}
                                      onClick={(e) => {
                                          // The closing animation cancels the browser's own smooth scroll, so scroll once the menu has closed.
                                          e.preventDefault();
                                          setOpen(false);
                                          pendingTarget.current = s.id;
                                      }}
                                      aria-current={active === s.id ? 'true' : undefined}
                                      className={`flex items-center justify-between border-t border-cream/8 py-3 font-serif text-lg font-semibold ${
                                        active === s.id ? 'text-rose' : 'text-cream'
                                      }`}
                                  >
                                      {s.label}
                                      {active === s.id && <Star size={14} className="fill-rose text-rose" aria-hidden="true" />}
                                  </a>
                              </li>
                          ))}
                      </motion.ul>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
