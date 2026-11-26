interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, highlight, description }: SectionHeadingProps) {
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-neon">
        <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#FBBF24]" />
        {eyebrow}
      </p>
      <h2 className="mt-5 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
        {highlight && <span className="text-neon"> {highlight}</span>}
      </h2>
      {description && <p className="mt-4 max-w-xl text-muted">{description}</p>}
    </div>
  );
}