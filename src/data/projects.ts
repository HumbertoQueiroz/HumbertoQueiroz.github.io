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
  screens: Pick<ProjectScreen, "src" | "orientation">[]
}

/** Na ordem da página. O Meu Vestir fecha a lista porque a seção Destaque, logo acima, já é dele. */
export const projectBases: ProjectBase[] = [
  {
    id: "app193",
    name: "App193",
    stack: ["React Native", "Expo", "React", "Node.js", "Fastify", "Prisma", "PostgreSQL", "Docker"],
    links: [
      { href: `${GITHUB}/APP-CBM-CAMPO-VERDE`, kind: "github" },
      { href: `${GITHUB}/APPCBM-BackEnd`, kind: "github" },
      { href: `${GITHUB}/AppCbmWeb`, kind: "github" },
      { href: "https://app-cbm-web.vercel.app", kind: "demo" },
    ],
    screens: [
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
