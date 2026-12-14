import { NotebookPen } from 'lucide-react';
import { howIWork, skillGroups } from '../data/skills';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="relative bg-dusk/60 py-24 lg:py-32">
      <div className="site-container grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <SectionHeading title="Skills" intro="Tools I've used in real projects, not just tutorials." />
          <figure className="mt-10 border-l-2 border-rose/50 pl-6">
            <figcaption className="flex items-center gap-2 font-serif text-2xl font-semibold text-cream">
              <NotebookPen size={20} className="text-rose" aria-hidden="true" />
              How I work
            </figcaption>
            <p className="mt-3 max-w-[60ch] text-[1.05rem] leading-relaxed text-cream/85">{howIWork}</p>
          </figure>
        </div>

        <dl className="divide-y divide-cream/10 border-y border-cream/10">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-3 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="font-serif text-xl font-semibold text-rose">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-cream/12 bg-night/50 px-3 py-1.5 text-sm font-semibold text-cream/90"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
