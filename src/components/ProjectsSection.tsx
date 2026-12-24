import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (slug: string) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            Selected Unity projects spanning simulations, gameplay systems, co-op mechanics, and educational games.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  onSelectProject: (slug: string) => void;
}

function ProjectCard({ project, onSelectProject }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800/90 bg-[#17171b] transition-colors duration-200 hover:border-amber-500/45">
      <a
        href={`/projects/${project.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelectProject(project.slug);
        }}
        className="block overflow-hidden border-b border-zinc-800/80 bg-[#131317]"
        aria-label={`View ${project.title} details`}
      >
        <img
          src={project.thumbnailUrl}
          alt={`${project.title} gameplay thumbnail`}
          loading="lazy"
          width={800}
          height={450}
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </a>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-medium tracking-wide text-amber-400">
          {project.category}
        </span>

        <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
          {project.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
          {project.shortDescription}
        </p>

        <div className="mt-5 pt-2">
          <button
            type="button"
            onClick={() => onSelectProject(project.slug)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-amber-300 transition-colors hover:text-white"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
