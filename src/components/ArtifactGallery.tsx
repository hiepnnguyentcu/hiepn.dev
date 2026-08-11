"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

type ImageArtifact = { type: "image"; src: string; alt: string; caption?: string };

function isUnoptimized(src: string): boolean {
  return /\.(gif|svg)$/.test(src);
}

export default function ArtifactGallery({ images }: { images: ImageArtifact[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => setCanScroll(el.scrollWidth > el.clientWidth + 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [images.length]);

  const scrollByItem = useCallback((dir: 1 | -1) => {
    const el = scrollRef.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>("[data-artifact-item]");
    const itemWidth = item ? item.getBoundingClientRect().width + 12 : el.clientWidth / 2;
    el.scrollBy({ left: dir * itemWidth, behavior: "smooth" });
  }, []);

  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i + 1) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, close, prev, next]);

  const active = lightboxIndex !== null ? images[lightboxIndex] : null;
  const activeNumber = lightboxIndex !== null ? lightboxIndex + 1 : null;

  return (
    <>
      <div className="relative mt-6 min-w-0">
        <div
          ref={scrollRef}
          className="no-scrollbar flex gap-3 overflow-x-auto [scroll-snap-type:x_mandatory]"
        >
          {images.map((artifact, i) => (
            <button
              key={i}
              type="button"
              data-artifact-item
              onClick={() => setLightboxIndex(i)}
              className="block min-w-[240px] shrink grow basis-0 overflow-hidden rounded-sm border border-border bg-background text-left transition-colors [scroll-snap-align:start] hover:border-accent-2 sm:min-w-[280px]"
            >
              <div className="relative h-64 sm:h-72">
                <Image
                  src={artifact.src}
                  alt={artifact.alt}
                  fill
                  unoptimized={isUnoptimized(artifact.src)}
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 78vw"
                  className="object-contain p-3"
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

        {canScroll && (
          <>
            <button
              type="button"
              onClick={() => scrollByItem(-1)}
              aria-label="Scroll previous"
              className="absolute left-0 top-28 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface font-mono text-lg text-foreground/70 shadow-sm transition-colors hover:border-accent-2 hover:text-accent-2 sm:flex"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollByItem(1)}
              aria-label="Scroll next"
              className="absolute right-0 top-28 hidden h-9 w-9 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface font-mono text-lg text-foreground/70 shadow-sm transition-colors hover:border-accent-2 hover:text-accent-2 sm:flex"
            >
              ›
            </button>
          </>
        )}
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
                  prev();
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
                  next();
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
