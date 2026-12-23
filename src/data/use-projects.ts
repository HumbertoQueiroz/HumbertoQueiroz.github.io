import { useMemo } from "react"
import { projectBases, type ProjectId } from "@/data/projects"
import { useLocale } from "@/i18n/locale"
import type { Project } from "@/types"

/** Projeto da seção "Destaque" (o que está em desenvolvimento agora). Fica fora de "Meus Projetos" para não se repetir. */
const FEATURED_ID: ProjectId = "meu-vestir"

/** Todos os projetos, já com os textos do idioma atual. */
function useAllProjects(): Project[] {
  const { locale, t } = useLocale()

  return useMemo(
    () =>
      projectBases.map((base) => {
        const text = t.projectItems[base.id]
        return {
          id: base.id,
          name: base.name,
          stack: base.stack,
          summary: text.summary,
          highlight: "highlight" in text ? text.highlight : undefined,
          links: base.links.map((link, index) => ({
            ...link,
            href: link.href.replace("{locale}", locale),
            label: text.links[index],
          })),
          screens: base.screens.map((screen, index) => ({
            ...screen,
            src: screen.src.replace("{locale}", locale),
            video: screen.video?.replace("{locale}", locale),
            ...text.screens[index],
          })),
        }
      }),
    [locale, t],
  )
}

/** Projetos da seção "Meus Projetos": todos, menos o do Destaque. */
export function useProjects() {
  return useAllProjects().filter((project) => project.id !== FEATURED_ID)
}

export function useFeaturedProject() {
  return useAllProjects().find((project) => project.id === FEATURED_ID)!
}
