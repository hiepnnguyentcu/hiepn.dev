"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type ImageArtifact = { type: "image"; src: string; alt: string; caption?: string };

export default function ArtifactGallery({ images }: { images: ImageArtifact[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const showPrev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const showNext = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, showPrev, showNext]);

  const active = openIndex !== null ? images[openIndex] : null;
  const activeNumber = openIndex !== null ? openIndex + 1 : null;

  return (
    <>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((artifact, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="block overflow-hidden rounded-sm border border-border bg-background text-left transition-colors hover:border-accent-2"
          >
            <div className="relative flex h-48 items-center justify-center overflow-hidden">
              <Image
                src={artifact.src}
                alt={artifact.alt}
                fill
                unoptimized={artifact.src.endsWith(".gif")}
                sizes="(min-width: 640px) 340px, 100vw"
                className="object-contain p-2"
              />
            </div>
            {artifact.caption && (
              <p className="border-t border-border px-3 py-2 font-mono text-[11px] leading-snug text-muted">
                {artifact.caption}
              </p>
            )}
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-10"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 font-mono text-xs text-white/70 transition-colors hover:text-white"
          >
            ✕ close
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 px-3 py-6 font-mono text-2xl text-white/70 transition-colors hover:text-white sm:left-4"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-6 font-mono text-2xl text-white/70 transition-colors hover:text-white sm:right-4"
              >
                ›
              </button>
            </>
          )}

          <div
            className="flex max-h-full max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[78vh] max-w-full rounded-sm object-contain"
            />
            {active.caption && (
              <p className="text-center font-mono text-xs text-white/70">{active.caption}</p>
            )}
            {images.length > 1 && (
              <p className="font-mono text-[11px] text-white/40">
                {activeNumber} / {images.length}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
