import { ArrowUpRight, ExternalLink } from "lucide-react";

function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-violet-100 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(50,35,90,0.12)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-violet-50">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#17152b]/40 via-transparent to-transparent opacity-60" />

        <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-800 backdrop-blur">
          {project.label}
        </span>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${project.name}`}
            className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#17152b] opacity-0 shadow-lg transition-all duration-300 hover:bg-violet-600 hover:text-white group-hover:opacity-100"
          >
            <ExternalLink size={19} />
          </a>
        )}
      </div>

      <div className="p-6 md:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-600">
          {project.category}
        </p>

        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-[#17152b] md:text-2xl">
            {project.name}
          </h3>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name}`}
              className="mt-1 text-gray-400 transition hover:text-violet-600"
            >
              <ArrowUpRight size={21} />
            </a>
          )}
        </div>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-gray-100 bg-gray-50 px-3 py-1.5 text-[11px] font-medium text-gray-600"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;