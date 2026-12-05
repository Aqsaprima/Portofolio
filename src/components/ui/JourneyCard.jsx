import { Calendar } from 'lucide-react';

export default function JourneyCard({
  step,
  category,
  icon: Icon,
  period,
  title,
  organization,
  description,
  tags,
}) {
  return (
    <article className="group relative rounded-2xl border border-ink-primary/8 bg-white p-5.5 shadow-[0_6px_24px_rgba(20,24,16,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-olive-primary/28 hover:shadow-[0_14px_34px_rgba(42,53,24,0.09)] sm:p-6">
      <span
        className="absolute top-7 left-[-22px] flex h-4.5 w-4.5 items-center justify-center rounded-full bg-olive-primary ring-4 ring-canvas sm:left-[-30px]"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
      </span>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-olive-primary/10 px-2.5 py-1 text-xs font-semibold text-olive-primary">
            <Icon size={13} aria-hidden="true" />
            {category}
          </span>
          <span className="font-mono text-xs font-medium text-ink-muted">#{step}</span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
          <Calendar size={13} className="text-gold-accent" aria-hidden="true" />
          {period}
        </span>
      </div>

      <h3 className="mb-1 text-lg leading-snug font-bold tracking-tight text-ink-primary">
        {title}
      </h3>
      <p className="mb-3 text-sm font-semibold text-olive-primary">{organization}</p>

      <p className="mb-4 text-[0.95rem] leading-relaxed text-ink-secondary">{description}</p>

      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-ink-primary/8 bg-canvas px-2.5 py-1 text-xs font-medium text-ink-secondary"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
