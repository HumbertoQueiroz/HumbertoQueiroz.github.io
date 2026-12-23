import { ScreensCarousel } from "@/components/sections/screens-carousel"
import { HighlightBadge } from "@/components/shared/highlight-badge"
import { ProjectLinks } from "@/components/shared/project-links"
import { cn } from "@/lib/utils"
import type { Project } from "@/types"

interface ProjectCardProps {
  project: Project
  /** Inverte os lados no desktop (telas à esquerda), para os projetos se alternarem. */
  reversed?: boolean
}

/** Bloco de um projeto: nome, resumo, prêmio, tecnologias e links de um lado; as telas dele do outro. */
export function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  const titleId = `projeto-${project.id}`

  return (
    <article
      aria-labelledby={titleId}
      className="grid items-center gap-8 overflow-hidden rounded-[1.5rem] bg-brand-navy/35 px-4 py-8 ring-1 ring-white/15 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-[2.5rem] lg:px-[3rem] lg:py-[2.5rem]"
    >
      <div className={cn("text-center lg:text-left", reversed && "lg:order-2")}>
        <h3 id={titleId} className="text-3xl leading-tight font-bold text-brand-cream lg:text-[2.75rem]">
          {project.name}
        </h3>
        <p className="mx-auto mt-3 max-w-[34rem] leading-relaxed text-brand-cream/90 lg:mx-0">{project.summary}</p>
        {project.highlight && <HighlightBadge className="mt-4">{project.highlight}</HighlightBadge>}
        <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full px-3 py-1 font-mono text-xs text-brand-cream/85 ring-1 ring-white/20">
              {tech}
            </li>
          ))}
        </ul>
        <ProjectLinks links={project.links} className="mt-6 lg:justify-start" />
      </div>

      <div className={cn("min-w-0", reversed && "lg:order-1")}>
        <ScreensCarousel project={project} />
      </div>
    </article>
  )
}
