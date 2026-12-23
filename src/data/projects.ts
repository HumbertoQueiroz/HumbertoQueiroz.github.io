import app193Emergencias from "@/assets/app193-emergencias.jpg"
import app193Localizacao from "@/assets/app193-localizacao.jpg"
import app193Login from "@/assets/app193-login.jpg"
import app193Ocorrencia from "@/assets/app193-ocorrencia.jpg"
import app193Painel from "@/assets/app193-painel.jpg"
import avatarScreen from "@/assets/meu-vestir-avatar.png"
import lookScreen from "@/assets/meu-vestir-look.png"
import piecesScreen from "@/assets/meu-vestir-pecas.png"
import peculiumFatura from "@/assets/peculium-fatura.jpg"
import peculiumPainel from "@/assets/peculium-painel.jpg"
import peculiumRateio from "@/assets/peculium-rateio.jpg"
import type { ProjectLink, ProjectScreen } from "@/types"

const GITHUB = "https://github.com/HumbertoQueiroz"

export type ProjectId = "app193" | "meu-vestir" | "peculium"

/**
 * Parte do projeto que não depende do idioma: imagens, links e tecnologias.
 * Os textos (resumo, destaque, legendas e rótulos dos links) ficam em `i18n/` e entram na mesma ordem.
 */
interface ProjectBase {
  id: ProjectId
  name: string
  stack: string[]
  links: Pick<ProjectLink, "href" | "kind">[]
  screens: Pick<ProjectScreen, "src" | "orientation" | "video">[]
}

/** Na ordem da página. O Meu Vestir aparece só na seção Destaque (ver use-projects.ts). */
export const projectBases: ProjectBase[] = [
  {
    id: "app193",
    name: "App193",
    stack: ["React Native", "Expo", "React", "Node.js", "Fastify", "Prisma", "PostgreSQL", "Docker"],
    links: [
      { href: `${GITHUB}/APP-CBM-CAMPO-VERDE`, kind: "github" },
      { href: `${GITHUB}/APPCBM-BackEnd`, kind: "github" },
      { href: `${GITHUB}/AppCbmWeb`, kind: "github" },
      // Um arquivo por idioma: useProjects troca {locale} por "pt" ou "en"
      { href: "/videos/demo-app193-{locale}.mp4", kind: "video" },
    ],
    screens: [
      { src: "/videos/demo-app193-{locale}.jpg", video: "/videos/demo-app193-{locale}.mp4", orientation: "video" },
      { src: app193Login, orientation: "portrait" },
      { src: app193Emergencias, orientation: "portrait" },
      { src: app193Localizacao, orientation: "portrait" },
      { src: app193Ocorrencia, orientation: "portrait" },
      { src: app193Painel, orientation: "landscape" },
    ],
  },
  {
    id: "peculium",
    name: "Peculium",
    stack: ["React", "TypeScript", "Tailwind CSS", "Fastify", "Prisma", "PostgreSQL", "Zod", "Vitest", "PWA"],
    links: [{ href: "https://controle-financeiro-rouge-five.vercel.app", kind: "site" }],
    screens: [
      { src: peculiumPainel, orientation: "portrait" },
      { src: peculiumFatura, orientation: "portrait" },
      { src: peculiumRateio, orientation: "portrait" },
    ],
  },
  {
    id: "meu-vestir",
    name: "Meu Vestir",
    stack: ["React", "TypeScript", "Fastify", "Prisma", "PostgreSQL", "Zod", "Jest"],
    links: [
      { href: "https://www.meuvestir.com.br", kind: "site" },
      { href: "https://www.meuvestir.com.br/demo", kind: "demo" },
      { href: "https://batalhadasstartups.com.br/meu-vestir-conquista-terceiro-lugar-na-quarta-temporada-do-batalha-das-startups/", kind: "site" },
    ],
    screens: [
      { src: avatarScreen, orientation: "landscape" },
      { src: piecesScreen, orientation: "landscape" },
      { src: lookScreen, orientation: "landscape" },
    ],
  },
]
