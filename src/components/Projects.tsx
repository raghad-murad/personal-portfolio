import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, Users, X } from 'lucide-react';
import { collections, moreProjects, projects } from '../data/projects';
import type { Project } from '../types';
import { GitHubIcon } from './Decor';
import SectionHeading from './SectionHeading';
import TechChip from './TechIcon';

function Meta({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-mist">
      <span>{project.context}</span>
      <span aria-hidden="true">·</span>
      <span>{project.period}</span>
      {project.team && (
        <span className="inline-flex items-center gap-1 rounded-full border border-rose/40 px-2 py-0.5 normal-case tracking-normal text-rose">
          <Users size={13} aria-hidden="true" /> {project.team}
        </span>
      )}
    </p>
  );
}

function Links({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" className={large ? 'btn btn-primary' : 'text-link inline-flex items-center gap-1.5 text-sm'}>
          <ExternalLink size={16} aria-hidden="true" /> Live demo
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className={large ? 'btn btn-ghost' : 'inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-cream/90 hover:text-rose'}
          aria-label={`${project.title} on GitHub`}
        >
          <GitHubIcon width={16} height={16} /> GitHub
        </a>
      )}
    </div>
  );
}

/** A drawn cover until a real screenshot exists: a terminal window with real lines from the project. */
function TerminalCover({ project }: { project: Project }) {
  return (
    <div className="border-b border-cream/10 bg-[#0e0a14] px-5 pb-5 pt-3" aria-hidden="true">
      <div className="flex items-center gap-1.5 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-cream/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-cream/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-cream/15" />
        <span className="ml-2 truncate font-mono text-[0.7rem] text-mist/70">{project.id}</span>
      </div>
      <pre className="overflow-hidden font-mono text-[0.78rem] leading-[1.7] text-cream/80">
        {project.cover.lines?.map((line) => (
          <div key={line} className={`overflow-hidden text-ellipsis whitespace-pre ${line.startsWith('✓') ? 'text-[#9fd8b4]' : line.startsWith('$') ? 'text-rose' : ''}`}>
            {line}
          </div>
        ))}
      </pre>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="panel grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
      <div className="relative flex items-center bg-[#0f1721] p-4 sm:p-6 lg:p-8">
        {project.cover.image && (
          <img
            src={project.cover.image}
            alt={project.cover.imageAlt ?? `${project.title} screenshot`}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-white/10 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)]"
          />
        )}
      </div>
      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <Meta project={project} />
        <h3 className="mt-3 font-serif text-[2.6rem] font-semibold leading-none text-cream">{project.title}</h3>
        <p className="mt-2 font-serif text-xl italic text-rose">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-cream/85">{project.description}</p>
        <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-cream/85">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
              {h}
            </li>
          ))}
        </ul>
        {project.role && (
          <p className="mt-4 text-sm leading-relaxed text-mist">
            <span className="font-bold text-cream">My role: </span>
            {project.role}
          </p>
        )}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </ul>
        <div className="mt-7">
          <Links project={project} large />
        </div>
      </div>
    </article>
  );
}

/** The full story of a project, opened from its card. A native <dialog>, so Esc, focus and screen readers work for free. */
function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${project.id}-details-title`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      className="project-dialog"
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close project details"
          className="icon-btn absolute right-3 top-3 z-10 h-11 w-11 bg-night/80"
        >
          <X size={20} />
        </button>
        {project.cover.image ? (
          <img src={project.cover.image} alt={project.cover.imageAlt ?? ''} className="w-full" />
        ) : (
          <TerminalCover project={project} />
        )}
      </div>
      <div className="p-6 sm:p-8">
        <Meta project={project} />
        <h3 id={`${project.id}-details-title`} className="mt-2.5 font-serif text-[2.1rem] font-semibold leading-tight text-cream">
          {project.title}
        </h3>
        <p className="mt-1 font-serif text-lg italic text-rose">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-cream/85">{project.description}</p>
        <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-cream/85">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
              {h}
            </li>
          ))}
        </ul>
        {project.role && (
          <p className="mt-4 text-sm leading-relaxed text-mist">
            <span className="font-bold text-cream">My role: </span>
            {project.role}
          </p>
        )}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </ul>
        <div className="mt-6">
          <Links project={project} large />
        </div>
      </div>
    </dialog>
  );
}

/** Short on purpose: what it is, one line, the stack. The rest lives behind "View project details". */
function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="panel flex flex-col overflow-hidden transition-[translate,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-rose/35">
      {project.cover.image ? (
        <img src={project.cover.image} alt={project.cover.imageAlt ?? ''} loading="lazy" className="aspect-[16/8] w-full object-cover" />
      ) : (
        <TerminalCover project={project} />
      )}
      <div className="flex flex-1 flex-col p-6">
        <Meta project={project} />
        <h3 className="mt-2.5 font-serif text-[1.9rem] font-semibold leading-tight text-cream">{project.title}</h3>
        <p className="mt-1 font-serif text-lg italic text-rose">{project.tagline}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-cream/80">{project.summary ?? project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <button type="button" onClick={() => setOpen(true)} className="text-link inline-flex min-h-11 items-center gap-1.5 text-sm" aria-haspopup="dialog">
            View project details <ArrowRight size={16} aria-hidden="true" />
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn h-11 w-11"
              aria-label={`${project.title} on GitHub`}
            >
              <GitHubIcon width={18} height={18} />
            </a>
          )}
        </div>
      </div>
      {open && <ProjectDetails project={project} onClose={() => setOpen(false)} />}
    </article>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="relative bg-dusk/60 py-24 lg:py-32">
      <div className="site-container">
        <SectionHeading
          title="Projects"
          intro="Selected work: full-stack apps, backend services, AI systems and hardware verification."
        />

        <div className="mt-12 space-y-6">
          <FeaturedProject project={featured} />
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-cream">More projects</h3>
            <ul className="mt-4 divide-y divide-cream/10 border-y border-cream/10">
              {moreProjects.map((p) => (
                <li key={p.title}>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 py-4 transition-colors duration-200 hover:text-rose"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-cream group-hover:text-rose">{p.title}</span>
                      <span className="block text-sm text-mist">
                        {p.text} · {p.tech}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-mist transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-cream">Course &amp; academic work</h3>
            <ul className="mt-4 divide-y divide-cream/10 border-y border-cream/10">
              {collections.map((c) => (
                <li key={c.title}>
                  <a href={c.github} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-4">
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-cream group-hover:text-rose">{c.title}</span>
                      <span className="block text-sm text-mist">{c.text}</span>
                    </span>
                    <GitHubIcon width={16} height={16} className="shrink-0 text-mist group-hover:text-rose" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
