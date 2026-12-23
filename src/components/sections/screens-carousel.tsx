import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { ChevronsLeft, ChevronsRight, Play } from "lucide-react"
import { PagerDots } from "@/components/shared/pager-dots"
import { useVideoDialog } from "@/components/shared/video-dialog"
import { useT } from "@/i18n/locale"
import { cn } from "@/lib/utils"
import type { Project } from "@/types"

/** Sem vídeo, o carrossel começa no segundo slide; com vídeo, começa nele. */
const DEFAULT_START = 1

/** Escala do cartão conforme a distância até o ativo: 0, 1 e os que esperam escondidos (leque do Figma). */
const FAN_SCALE = [1, 0.86, 0.69]

/** Itens largos encolhem mais ao lado do vídeo (e o próprio vídeo, quando é vizinho), para não sair do bloco. */
const WIDE_FAN_SCALE = [1, 0.6, 0.5]

/** Deslocamento mínimo (px) para um gesto de deslizar valer como troca de tela. */
const SWIPE_THRESHOLD = 40

/** Largura do cartão por formato da tela (celular em pé é mais estreito que painel/web). */
const CARD_WIDTH = {
  landscape: "w-[14rem] md:w-[18rem] lg:w-[20.5rem]",
  portrait: "w-[8rem] md:w-[10.5rem] lg:w-[11.2rem]",
  video: "w-[17rem] md:w-[26rem] lg:w-[27rem]",
} as const
const CARD_ASPECT = { landscape: "aspect-[216/255]", portrait: "aspect-[540/1170]", video: "aspect-video" } as const

const arrowClass =
  "flex size-9 items-center justify-center rounded-full text-brand-cream/80 transition hover:scale-110 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"

/** Posição circular de um cartão em relação ao ativo: de -metade a +metade, passando pelo começo e pelo fim. */
function offsetFrom(index: number, selected: number, total: number) {
  const half = Math.floor(total / 2)
  return ((index - selected + total + half) % total) - half
}

/**
 * Carrossel infinito em leque com as telas de um único projeto: o cartão ativo no centro e os vizinhos menores, sobrepostos.
 * Cada cartão é posicionado pelo seu deslocamento circular, então depois do último vem o primeiro.
 * Só um vizinho de cada lado fica visível, para o leque caber no bloco; os demais esperam invisíveis.
 */
export function ScreensCarousel({ project }: { project: Project }) {
  const t = useT()
  const { name, screens } = project
  const total = screens.length
  const [selected, setSelected] = useState(() => {
    const videoIndex = screens.findIndex((screen) => screen.video)
    return videoIndex >= 0 ? videoIndex : DEFAULT_START
  })
  const { openVideo, dialog } = useVideoDialog(screens.find((screen) => screen.video)?.video)
  const dragStart = useRef<number | null>(null)
  /** Com o mouse, soltar depois de arrastar também dispara um clique no cartão: ele deve ser ignorado. */
  const swiped = useRef(false)

  const goTo = (index: number) => setSelected(((index % total) + total) % total)
  const next = () => goTo(selected + 1)
  const prev = () => goTo(selected - 1)

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") next()
    if (event.key === "ArrowLeft") prev()
  }
  const onPointerDown = (event: PointerEvent) => {
    dragStart.current = event.clientX
    swiped.current = false
  }
  const onPointerUp = (event: PointerEvent) => {
    if (dragStart.current === null) return
    const delta = event.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(delta) <= SWIPE_THRESHOLD) return
    swiped.current = true
    ;(delta < 0 ? next : prev)()
  }

  const onCardClick = (index: number) => {
    if (swiped.current) {
      swiped.current = false
      return
    }
    if (index === selected && screens[index].video) openVideo()
    else goTo(index)
  }

  const current = screens[selected]

  return (
    <div className="w-full">
      <div
        role="region"
        aria-roledescription={t.carousel.roleDescription}
        aria-label={t.carousel.region(name)}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (dragStart.current = null)}
        className={cn(
          "relative h-[19rem] touch-pan-y rounded-xl select-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none md:h-[24rem] lg:h-[25.5rem]",
          // Com o vídeo no centro, os vizinhos se afastam para continuar aparecendo
          current.video
            ? "[--gap:5.5rem] md:[--gap:10.5rem] lg:[--gap:10.75rem]"
            : "[--gap:4.75rem] md:[--gap:6.25rem] lg:[--gap:6.75rem]",
        )}
      >
        {screens.map((screen, index) => {
          const offset = offsetFrom(index, selected, total)
          const distance = Math.abs(offset)
          const isHidden = distance > 1
          const isPlayable = distance === 0 && Boolean(screen.video)
          const shrinksMore = screen.video || (current.video && screen.orientation === "landscape")
          const scale = (shrinksMore ? WIDE_FAN_SCALE : FAN_SCALE)[Math.min(distance, 2)]
          return (
            <button
              key={screen.src}
              type="button"
              onClick={() => onCardClick(index)}
              aria-label={isPlayable ? t.carousel.play(screen.title) : t.carousel.view(screen.title)}
              aria-haspopup={isPlayable ? "dialog" : undefined}
              aria-current={distance === 0}
              aria-hidden={isHidden}
              tabIndex={isHidden ? -1 : 0}
              style={{
                zIndex: 30 - distance * 10,
                transform: `translate(calc(-50% + ${offset} * var(--gap)), -50%) scale(${scale})`,
              }}
              className={cn(
                "absolute top-1/2 left-1/2 block overflow-hidden rounded-[1rem] border border-[#d9ccff]/40 shadow-2xl shadow-black/50 transition-[transform,opacity,filter] duration-500 ease-out",
                CARD_WIDTH[screen.orientation],
                distance === 0 && !isPlayable ? "cursor-default" : "cursor-pointer hover:brightness-110",
                // Em volta do vídeo, as telas ficam desfocadas para ele se destacar
                current.video && distance > 0 && "blur-[6px]",
                isHidden && "pointer-events-none opacity-0",
              )}
            >
              <img
                src={screen.src}
                alt={screen.alt}
                loading="lazy"
                draggable={false}
                className={cn("w-full object-cover object-top", CARD_ASPECT[screen.orientation])}
              />
              {screen.video && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <span className="flex size-14 items-center justify-center rounded-full bg-brand-purple text-white shadow-lg shadow-black/50 ring-2 ring-white/70 md:size-16">
                    <Play className="ml-1 size-7 fill-current" />
                  </span>
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button type="button" aria-label={t.carousel.previous(name)} onClick={prev} className={arrowClass}>
          <ChevronsLeft className="size-7" strokeWidth={1.5} />
        </button>
        <PagerDots
          count={total}
          selected={selected}
          onSelect={goTo}
          label={t.carousel.choose(name)}
          labelFor={(i) => t.carousel.goTo(screens[i].title)}
        />
        <button type="button" aria-label={t.carousel.next(name)} onClick={next} className={arrowClass}>
          <ChevronsRight className="size-7" strokeWidth={1.5} />
        </button>
      </div>

      {/* Altura mínima de título + 3 linhas: o bloco não pula ao trocar de tela. */}
      <div className="mt-1 min-h-[5.5rem] text-center" aria-live="polite">
        <p className="font-semibold text-brand-cream">{current.title}</p>
        <p className="mx-auto mt-1 max-w-[26rem] text-sm text-brand-cream/80">{current.description}</p>
      </div>

      {dialog}
    </div>
  )
}
