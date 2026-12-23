import { useRef, useState } from "react"
import { Play, X } from "lucide-react"
import { ButtonLink } from "@/components/shared/button-link"
import { useT } from "@/i18n/locale"

/**
 * Player por cima da página: devolve a função que abre e o `<dialog>` a renderizar.
 * `src` é o .mp4; a capa é o .jpg de mesmo nome. O vídeo só é baixado ao abrir.
 */
export function useVideoDialog(src: string | undefined) {
  const t = useT()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const openVideo = () => {
    setOpen(true)
    dialogRef.current?.showModal()
  }

  const dialog = src && (
    <dialog
      ref={dialogRef}
      aria-label={t.projects.videoLabel}
      onClose={() => setOpen(false)}
      onClick={(event) => {
        // Clique no fundo (fora do conteúdo) fecha
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="m-auto w-[min(94vw,80rem,calc((100svh-7rem)*16/9))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80"
    >
      <div className="flex flex-col items-end gap-3">
        <button
          type="button"
          aria-label={t.projects.closeVideo}
          onClick={() => dialogRef.current?.close()}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          <X className="size-5" />
        </button>
        {open && (
          <video
            src={src}
            poster={src.replace(/\.mp4$/, ".jpg")}
            controls
            autoPlay
            muted
            playsInline
            className="aspect-video w-full rounded-xl bg-brand-navy shadow-2xl shadow-black/60"
          />
        )}
      </div>
    </dialog>
  )

  return { openVideo, dialog }
}

interface VideoLinkProps {
  src: string
  label: string
}

/** Botão que abre o vídeo. Continua sendo um link para o arquivo, então abrir em nova aba (Ctrl+clique) funciona. */
export function VideoLink({ src, label }: VideoLinkProps) {
  const { openVideo, dialog } = useVideoDialog(src)

  return (
    <>
      <ButtonLink
        href={src}
        tone="glass"
        size="xs"
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey) return
          event.preventDefault()
          openVideo()
        }}
      >
        <Play className="size-4" />
        {label}
      </ButtonLink>
      {dialog}
    </>
  )
}
