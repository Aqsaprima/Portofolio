import { ExternalLink, Github } from 'lucide-react';

export default function ProjectCard({
  image,
  title,
  description,
  category,
  projectUrl,
  githubLinks = [],
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-primary/8 bg-white shadow-[0_6px_24px_rgba(20,24,16,0.04)] transition duration-200 hover:-translate-y-1 hover:border-olive-primary/28 hover:shadow-[0_18px_40px_rgba(42,53,24,0.1)]">
      <div className="relative aspect-video overflow-hidden border-b border-ink-primary/8 bg-sage-tint/60">
        <img
          src={image}
          alt={`Tangkapan layar ${title}`}
          className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5.5 sm:p-6">
        {category && (
          <span className="mb-3 inline-flex w-fit rounded-full bg-olive-primary/10 px-2.5 py-1 text-xs font-semibold text-olive-primary">
            {category}
          </span>
        )}

        <h3 className="mb-2 text-lg leading-snug font-bold tracking-tight text-ink-primary">
          {title}
        </h3>

        <p className="mb-6 flex-1 text-[0.94rem] leading-relaxed text-ink-secondary">
          {description}
        </p>

        {(githubLinks.length > 0 || projectUrl) && (
          <div className="flex flex-col gap-2 border-t border-ink-primary/8 pt-4">
            {githubLinks.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {githubLinks.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-ink-primary/12 bg-canvas px-3 py-2.25 text-xs font-semibold whitespace-nowrap text-ink-primary transition hover:border-olive-primary hover:text-olive-primary"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>{repo.label}</span>
                  </a>
                ))}
              </div>
            )}

            {projectUrl && (
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-olive-primary px-3 py-2.25 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-olive-hover"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Lihat Proyek</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
