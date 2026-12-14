interface SectionHeadingProps {
  title: string;
  intro?: string;
}

/** One heading style for every section: a serif title and an optional plain line under it. */
export default function SectionHeading({ title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-balance font-serif text-[clamp(2.4rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-cream">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-mist">{intro}</p>}
    </div>
  );
}
