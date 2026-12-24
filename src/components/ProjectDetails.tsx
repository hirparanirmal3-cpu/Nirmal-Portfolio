import { ArrowLeft, ExternalLink, Image as ImageIcon } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectDetailsProps {
  project: Project;
  onBackToProjects: () => void;
}

function toEmbedVideoUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        const id = parsed.searchParams.get('v');
        if (id) return `https://www.youtube.com/embed/${id}`;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        if (id) return `https://www.youtube.com/embed/${id}`;
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return trimmed;
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      if (id) return `https://www.youtube.com/embed/${id}`;
    }

    if (host === 'vimeo.com') {
      const id = parsed.pathname.slice(1).split('/')[0];
      if (id && /^\d+$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }
  } catch {
    // Relative paths like /assets/videos/demo.mp4 fall through untouched
  }

  return trimmed;
}

export function ProjectDetails({ project, onBackToProjects }: ProjectDetailsProps) {
  const hasLinks =
    Boolean(project.links.demoUrl) ||
    Boolean(project.links.repoUrl) ||
    Boolean(project.links.storeUrl);

  const normalizedVideoUrl = toEmbedVideoUrl(project.videoUrl);
  const isDirectVideo =
    normalizedVideoUrl.endsWith('.mp4') || normalizedVideoUrl.endsWith('.webm');

  return (
    <main className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </button>

        {/* Header */}
        <header className="mt-8 border-b border-zinc-800/80 pb-8">
          <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            {project.category}
          </span>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {project.overview}
          </p>

          {/* Optional project links */}
          {hasLinks && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.links.demoUrl && (
                <a
                  href={project.links.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
                >
                  <span>View Demo / Build</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.links.storeUrl && (
                <a
                  href={project.links.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  <span>Store Page</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.links.repoUrl && (
                <a
                  href={project.links.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Development Contributions */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
            My Development Contributions
          </h2>
          <ul className="mt-4 space-y-3 rounded-xl border border-zinc-800/90 bg-[#17171b] p-6">
            {project.contributions.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gameplay Video (hidden when empty) */}
        {normalizedVideoUrl && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Gameplay Video
            </h2>

            <div className="mt-4 overflow-hidden rounded-xl border border-zinc-800/90 bg-[#17171b]">
              {isDirectVideo ? (
                <video
                  src={normalizedVideoUrl}
                  controls
                  className="aspect-video w-full bg-black"
                />
              ) : (
                <iframe
                  src={normalizedVideoUrl}
                  title={`${project.title} gameplay video`}
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </section>
        )}

        {/* Gameplay Screenshots (hidden when empty) */}
        {project.screenshots.length > 0 && (
          <section className="mt-10">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-amber-400" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
                Gameplay Screenshots
              </h2>
            </div>

            <div className="mt-4 grid grid-cols-1 items-start gap-5 sm:grid-cols-2">
              {project.screenshots.map((shot, idx) => (
                <figure
                  key={idx}
                  className="overflow-hidden rounded-xl border border-zinc-800/90 bg-[#17171b]"
                >
                  <div className="flex items-center justify-center bg-[#111113] p-2">
                    <img
                      src={shot.url}
                      alt={shot.caption || `${project.title} screenshot ${idx + 1}`}
                      loading="lazy"
                      className="max-h-[520px] w-full rounded-lg object-contain"
                    />
                  </div>
                  {shot.caption.trim() && (
                    <figcaption className="border-t border-zinc-800/80 px-4 py-2.5 text-xs text-zinc-400">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
