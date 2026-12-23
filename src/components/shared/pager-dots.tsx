import { Sparkle } from "lucide-react"
import { cn } from "@/lib/utils"

interface PagerDotsProps {
  count: number
  selected: number
  onSelect: (index: number) => void
  /** Texto acessível de cada indicador. */
  labelFor: (index: number) => string
  className?: string
  /** Nome acessível do grupo (deve ser único na página). */
  label?: string
}

/** Indicadores de página: bolinhas, com uma estrela no item ativo (como no Figma). */
export function PagerDots({ count, selected, onSelect, labelFor, className, label = "Escolher tela" }: PagerDotsProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center max-md:-mx-3 md:gap-x-2", className)} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSelect(index)}
          aria-label={labelFor(index)}
          aria-current={index === selected}
          className="group flex size-6 md:size-7 min-h-[24px] min-w-[24px] cursor-pointer items-center justify-center text-white transition-transform hover:scale-125 focus-visible:outline-2 focus-visible:outline-white"
        >
          {index === selected ? (
            <Sparkle className="size-5 fill-white" />
          ) : (
            <span className="size-2 rounded-full bg-white/60 transition-colors group-hover:bg-white" />
          )}
        </button>
      ))}
    </div>
  )
}
