import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { ChevronsLeft, ChevronsRight } from "lucide-react"
import { PagerDots } from "@/components/shared/pager-dots"
import { useT } from "@/i18n/locale"
import { cn } from "@/lib/utils"
import type { Project } from "@/types"

/** Começa no segundo slide para os vizinhos aparecerem dos dois lados. */
const START_INDEX = 1

/** Escala do cartão conforme a distância até o ativo: 0, 1 e os que esperam escondidos (leque do Figma). */
const FAN_SCALE = [1, 0.86, 0.69]

/** Deslocamento mínimo (px) para um gesto de deslizar valer como troca de tela. */
const SWIPE_THRESHOLD = 40

/** Largura do cartão por formato da tela (celular em pé é mais estreito que painel/web). */
const CARD_WIDTH = {
  landscape: "w-[14rem] md:w-[18rem] lg:w-[20.5rem]",
  portrait: "w-[8rem] md:w-[10.5rem] lg:w-[11.2rem]",
} as const
const CARD_ASPECT = { landscape: "aspect-[216/255]", portrait: "aspect-[540/1170]" } as const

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
  const [selected, setSelected] = useState(START_INDEX)
  const dragStart = useRef<number | null>(null)

  const goTo = (index: number) => setSelected(((index % total) + total) % total)
  const next = () => goTo(selected + 1)
  const prev = () => goTo(selected - 1)

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") next()
    if (event.key === "ArrowLeft") prev()
  }
  const onPointerDown = (event: PointerEvent) => {
    dragStart.current = event.clientX
  }
  const onPointerUp = (event: PointerEvent) => {
    if (dragStart.current === null) return
    const delta = event.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(delta) > SWIPE_THRESHOLD) (delta < 0 ? next : prev)()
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
        className="relative h-[19rem] touch-pan-y rounded-xl select-none [--gap:4.75rem] focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none md:h-[24rem] md:[--gap:6.25rem] lg:h-[25.5rem] lg:[--gap:6.75rem]"
      >
        {screens.map((screen, index) => {
          const offset = offsetFrom(index, selected, total)
          const distance = Math.abs(offset)
          const isHidden = distance > 1
          return (
            <button
              key={screen.src}
              type="button"
              onClick={() => goTo(index)}
              aria-label={t.carousel.view(screen.title)}
              aria-current={distance === 0}
              aria-hidden={isHidden}
              tabIndex={isHidden ? -1 : 0}
              style={{
                zIndex: 30 - distance * 10,
                transform: `translate(calc(-50% + ${offset} * var(--gap)), -50%) scale(${FAN_SCALE[Math.min(distance, 2)]})`,
              }}
              className={cn(
                "absolute top-1/2 left-1/2 block overflow-hidden rounded-[1rem] border border-[#d9ccff]/40 shadow-2xl shadow-black/50 transition-[transform,opacity,filter] duration-500 ease-out",
                CARD_WIDTH[screen.orientation],
                distance === 0 ? "cursor-default" : "hover:brightness-110",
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
    </div>
  )
}
