import book from '../assets/about/butterfly-book.webp';
import { aboutStory, interests } from '../data/about';
import { personal } from '../data/personal';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[44rem] rounded-full bg-plum/35 blur-[120px]" />

      <div className="site-container relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <img
          src={book}
          width={672}
          height={844}
          loading="lazy"
          alt="An open book under a crescent moon, with glowing purple butterflies rising out of its pages"
          className="mx-auto w-full max-w-sm select-none mix-blend-lighten [mask-image:radial-gradient(ellipse_62%_58%_at_50%_50%,#000_70%,transparent)] lg:max-w-md"
          draggable={false}
        />

        <div>
          <h2 className="font-serif text-[clamp(2.4rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-cream">
            Hi, I&apos;m <span className="italic text-rose">{personal.firstName}</span>.
          </h2>

          <div className="mt-6 max-w-[65ch] space-y-4 text-[1.08rem] leading-relaxed text-cream/85">
            {aboutStory.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <p className="mt-6 font-hand text-3xl leading-snug text-rose">{personal.tagline}</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-x-8">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-mist sm:pt-2">Interests</p>
            <ul className="flex flex-wrap gap-2">
              {interests.map(({ icon: Icon, label }) => (
                <li key={label} className="chip px-3.5 py-1.5 text-sm">
                  <Icon size={15} className="text-rose" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-mist sm:pt-2">Languages</p>
            <ul className="flex flex-wrap gap-2">
              {personal.languages.map((l) => (
                <li key={l.name} className="chip px-3.5 py-1.5 text-sm">
                  {l.name} <span className="font-normal text-mist">· {l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
