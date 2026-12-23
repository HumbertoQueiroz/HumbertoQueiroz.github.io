import portrait from "@/assets/humberto-blazer.jpg"
import { Wordmark } from "@/components/shared/logo"
import { profile } from "@/data/profile"
import { useT } from "@/i18n/locale"

/** Foto num círculo, com contorno roxo, enquadrada no rosto, e a marca devhumberto embaixo. */
export function PortraitBadge() {
  const t = useT()

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative size-52 overflow-hidden rounded-full ring-4 ring-brand-purple md:size-64 lg:size-[21rem]">
        <img
          src={portrait}
          alt={t.portraitAlt(profile.name)}
          width={900}
          height={1117}
          loading="lazy"
          className="size-full origin-[50%_22%] scale-[1.35] object-cover object-top"
        />
      </div>
      <Wordmark className="h-12 text-brand-cream lg:h-[3.4rem]" />
    </div>
  )
}
