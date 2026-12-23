import { GithubIcon } from "@/components/icons/brand-icons"
import { Reveal } from "@/components/shared/reveal"
import { Section } from "@/components/shared/section"
import { SectionTitle } from "@/components/shared/section-title"
import { SmartLink } from "@/components/shared/smart-link"
import { ProjectCard } from "@/components/sections/project-card"
import { githubUrl } from "@/data/profile"
import { useProjects } from "@/data/use-projects"
import { useT } from "@/i18n/locale"

export function Projects() {
  const t = useT()
  const projects = useProjects()

  return (
    <Section id="projetos" tone="purpleSide" className="pt-14 pb-32 md:pb-14 lg:py-[4rem]">
      <SmartLink
        href={githubUrl}
        aria-label={t.projects.githubLabel} title={t.projects.githubTitle}
        className="absolute top-[4.75rem] left-[5rem] z-20 hidden h-[11.6rem] w-[3.6rem] flex-col items-center rounded-[1.2rem_0.3rem_1.2rem_0.3rem] bg-linear-to-b from-[#6a2cf0] to-[#4a17c9] pt-[0.9rem] text-[0.85rem] font-medium text-white shadow-[0_0_1rem_rgb(114_38_255/0.55)] transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none lg:flex"
      >
        <GithubIcon className="size-[1.6rem] shrink-0" />
        {/* O texto ocupa o espaço restante e fica centralizado na vertical, como o menu. */}
        <span className="flex flex-1 rotate-180 items-center justify-center [writing-mode:vertical-rl]">GitHub</span>
      </SmartLink>

      <div className="w-full max-w-[66rem]">
        <Reveal className="text-center">
          <SectionTitle sectionId="projetos" className="lg:text-[5.2rem]">
            {t.projects.title}
          </SectionTitle>
        </Reveal>
        <div className="mt-10 flex flex-col gap-8 lg:mt-[3rem] lg:gap-[2.5rem]">
          {projects.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} reversed={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
