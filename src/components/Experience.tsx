import { Award, Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import { timeline } from '../data/experience';
import type { TimelineEntry } from '../types';
import SectionHeading from './SectionHeading';

const icons = { work: Briefcase, education: GraduationCap, course: Award } as const;

function Certificates({ entry }: { entry: TimelineEntry }) {
  if (!entry.certificates?.length) return null;
  // A single certificate with no link yet shows nothing; a list of tracks always shows its names.
  if (entry.certificates.length === 1) {
    const [c] = entry.certificates;
    return c.url ? (
      <a href={c.url} target="_blank" rel="noreferrer" className="text-link mt-3 inline-flex items-center gap-1.5 text-sm">
        View {c.label.toLowerCase()} <ExternalLink size={14} aria-hidden="true" />
      </a>
    ) : null;
  }
  return (
    <ul className="mt-3 space-y-2">
      {entry.certificates.map((c) => (
        <li key={c.label} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-[0.95rem]">
          <span className="font-semibold text-cream">{c.label}</span>
          {c.note && <span className="text-sm text-mist">{c.note}</span>}
          {c.url && (
            <a href={c.url} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-1 text-sm">
              Certificate <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="site-container">
        <SectionHeading title="Experience & education" />

        <ol className="mt-12 border-t border-cream/10">
          {timeline.map((entry) => {
            const Icon = icons[entry.kind];
            return (
              <li
                key={`${entry.title}-${entry.organization}`}
                className="grid gap-3 border-b border-cream/10 py-8 md:grid-cols-[12rem_1fr] md:gap-10 lg:grid-cols-[15rem_1fr]"
              >
                <p className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.1em] text-mist md:items-start md:pt-2">
                  <Icon size={17} className="shrink-0 text-rose" aria-hidden="true" />
                  {entry.dates}
                </p>
                <div className="max-w-3xl">
                  <h3 className="font-serif text-[1.9rem] font-semibold leading-tight text-cream">{entry.title}</h3>
                  <p className="font-semibold text-rose">
                    {entry.organization}
                    {entry.location && <span className="font-normal text-mist"> · {entry.location}</span>}
                  </p>
                  <p className="mt-3 leading-relaxed text-cream/85">{entry.description}</p>
                  {entry.points.length > 0 && (
                    <ul className="mt-3 space-y-2 leading-relaxed text-cream/85">
                      {entry.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Certificates entry={entry} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
