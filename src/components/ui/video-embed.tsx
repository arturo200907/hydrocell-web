"use client";

import * as React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Embed diferido de YouTube/Vimeo: muestra solo la miniatura (ligera)
 * y carga el iframe únicamente cuando el usuario hace clic.
 * Crítico para performance: evita ~1MB de JS de terceros en la carga inicial.
 */
export function VideoEmbed({
  youtubeId,
  vimeoId,
  title,
  poster,
  className,
}: {
  youtubeId?: string;
  vimeoId?: string;
  title: string;
  poster?: string;
  className?: string;
}) {
  const [active, setActive] = React.useState(false);

  const src = youtubeId
    ? `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`
    : `https://player.vimeo.com/video/${vimeoId}?autoplay=1`;

  const thumb =
    poster ??
    (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined);

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-2xl bg-ink-900 shadow-card",
        className
      )}
    >
      {active ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`Reproducir video: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          {thumb && (
            <Image
              src={thumb}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03]"
              unoptimized={!poster}
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
            <Play className="ml-1 h-7 w-7 fill-primary-600 text-primary-600 sm:h-8 sm:w-8" />
          </span>
        </button>
      )}
    </div>
  );
}
