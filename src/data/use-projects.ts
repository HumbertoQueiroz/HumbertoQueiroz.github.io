import { useMemo } from "react"
import { projectBases } from "@/data/projects"
import { useT } from "@/i18n/locale"
import type { Project } from "@/types"

/** Projetos já com os textos do idioma atual. */
export function useProjects(): Project[] {
  const t = useT()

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
          links: base.links.map((link, index) => ({ ...link, label: text.links[index] })),
          screens: base.screens.map((screen, index) => ({ ...screen, ...text.screens[index] })),
        }
      }),
    [t],
  )
}

/** Projeto exibido na seção "Destaque" (o que está em desenvolvimento agora). */
export function useFeaturedProject() {
  return useProjects().find((project) => project.id === "meu-vestir")!
}
