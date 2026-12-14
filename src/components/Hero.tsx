import { motion, type Variants } from 'framer-motion';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import room from '../assets/backgrounds/home-room.webp';
import { personal } from '../data/personal';
import { GitHubIcon, LinkedInIcon } from './Decor';

interface HeroProps {
    /** The entrance waits until the intro screen has left. */
    ready: boolean;
}

const ease = [0.23, 1, 0.32, 1] as const;
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } };
const rise: Variants = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function Hero({ ready }: HeroProps) {
    const state = ready ? 'show' : 'hidden';

    return (
        <section
            id="home"
            className="relative flex min-h-dvh items-center overflow-hidden bg-[linear-gradient(to_bottom,#120c1a,#1d1225)] pb-16 pt-24 lg:py-24"
        >
            {/* The room: on the right on laptops, on top on phones. */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.9, ease }}
                className="hero-mask absolute inset-x-0 top-0 h-[44dvh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[62%]"
            >
                <img
                    src={room}
                    width={1072}
                    height={753}
                    fetchPriority="high"
                    alt="Raghad’s mascot, a girl in a black hijab with a bow pin, thinking at her laptop in a moonlit room while a tabby cat sleeps on the desk"
                    className="h-full w-full object-cover object-[55%_40%] lg:object-[78%_55%]"
                />
            </motion.div>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-[50%] bg-[linear-gradient(to_right,#140d1c_40%,transparent)] lg:block"
            />

            <motion.div
                variants={group}
                initial="hidden"
                animate={state}
                className="site-container relative z-10 mt-[30dvh] w-full lg:mt-0"
            >
                <div className="max-w-xl lg:max-w-[min(40rem,44vw)]">
                    <motion.p variants={rise} className="font-hand text-3xl leading-none text-rose">
                        Hello, I&apos;m
                    </motion.p>

                    <motion.h1
                        variants={rise}
                        className="mt-2 text-balance font-serif text-[clamp(2.75rem,6.4vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-cream"
                    >
                        {personal.name}
                    </motion.h1>

                    <motion.p variants={rise} className="mt-5 font-serif text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold italic text-rose">
                        {personal.title}
                    </motion.p>

                    <motion.p variants={rise} className="mt-4 max-w-[34rem] text-lg leading-relaxed text-cream/85">
                        {personal.intro}
                    </motion.p>

                    <motion.ul variants={rise} className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold text-mist">
                        <li>{personal.degreeLine}</li>
                        <li className="inline-flex items-center gap-1.5">
                            <MapPin size={15} className="text-rose" aria-hidden="true" />
                            {personal.location} · {personal.availability}
                        </li>
                    </motion.ul>

                    <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
                        <a href="#projects" className="btn btn-primary group">
                            View my projects
                            <ArrowRight
                                size={17}
                                aria-hidden="true"
                                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                            />
                        </a>
                        <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                            <FileText size={17} className="text-rose" aria-hidden="true" />
                            Resume / CV
                        </a>
                        <span className="mx-1 hidden h-6 w-px bg-cream/15 sm:block" aria-hidden="true" />
                        <a href={personal.links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="icon-btn">
                            <GitHubIcon width={19} height={19} />
                        </a>
                        <a href={personal.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="icon-btn">
                            <LinkedInIcon width={19} height={19} />
                        </a>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
