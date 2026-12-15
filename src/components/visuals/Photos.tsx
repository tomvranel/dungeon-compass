"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Img, Mark } from "@/lib/visuals";
import { cn } from "@/lib/cn";

/** Circles on the spot to notice, positioned in percent of the picture. */
function Marks({ marks, big }: { marks?: Mark[]; big?: boolean }) {
  if (!marks?.length) return null;
  return (
    <>
      {marks.map((m, i) => (
        <span key={i} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${m.x}%`, top: `${m.y}%` }}>
          <span
            className={cn(
              "block rounded-full border-2 border-gold shadow-[0_0_0_2px_rgba(14,12,10,0.65)]",
              big ? "h-12 w-12 sm:h-16 sm:w-16" : "h-6 w-6",
            )}
          />
          {big && m.label && (
            <span
              className={cn(
                "absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-ink/90 px-1.5 py-0.5 text-xs font-semibold text-gold-2 sm:text-sm",
                // Marks near the right edge put their label on the left, so it stays on the picture.
                m.x > 70 ? "right-full mr-2" : "left-full ml-2",
              )}
            >
              {m.label}
            </span>
          )}
        </span>
      ))}
    </>
  );
}

const TILE = 4 / 3;

/** Screenshots as same-size tiles (two per row); each opens full size with its marks, caption and source. */
export function PhotoStrip({ images, className, large }: { images: Img[]; className?: string; large?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  if (!images.length) return null;
  return (
    <>
      <ul className={cn("grid gap-3", images.length > 1 ? "grid-cols-2" : large ? "max-w-md" : "max-w-xs", className)}>
        {images.map((im, i) => {
          const shape = { aspectRatio: `${im.width} / ${im.height}` };
          return (
            <li key={im.src} className="min-w-0">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-edge bg-ink transition-colors hover:border-gold/60"
                aria-label={`Open screenshot: ${im.alt}`}
              >
                {/* The picture keeps its own shape inside the tile, so the marks stay on their spots. */}
                <span className="relative block" style={im.width / im.height >= TILE ? { ...shape, width: "100%" } : { ...shape, height: "100%" }}>
                  <img src={im.src} alt={im.alt} width={im.width} height={im.height} loading="lazy" decoding="async" className="h-full w-full" />
                  <Marks marks={im.marks} />
                </span>
              </button>
              {im.caption && <p className="mt-1.5 text-xs leading-snug text-parch-2">{im.caption}</p>}
            </li>
          );
        })}
      </ul>
      {open !== null && <Lightbox images={images} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

function Lightbox({ images, index, onIndex, onClose }: { images: Img[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const im = images[index];
  const many = images.length > 1;
  const step = (d: number) => onIndex((index + d + images.length) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (many && e.key === "ArrowRight") onIndex((index + 1) % images.length);
      else if (many && e.key === "ArrowLeft") onIndex((index - 1 + images.length) % images.length);
      else return;
      e.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = overflow;
    };
  }, [index, images.length, many, onClose, onIndex]);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={im.alt} className="fixed inset-0 z-[100] flex flex-col bg-ink/95 p-3 sm:p-6" onClick={onClose}>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 pb-3">
        <p className="text-sm tabular-nums text-dim">{many ? `${index + 1} / ${images.length}` : ""}</p>
        <button type="button" onClick={onClose} className="btn-ghost p-2" aria-label="Close">
          <X className="h-5 w-5" />
        </button>
      </div>
      <figure className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3">
        <div
          className="relative"
          style={{ aspectRatio: `${im.width} / ${im.height}`, width: `min(100%, calc((100vh - 13rem) * ${im.width / im.height}))` }}
          onClick={(e) => e.stopPropagation()}
        >
          <img src={im.src} alt={im.alt} width={im.width} height={im.height} className="h-full w-full rounded-lg object-contain" />
          <Marks marks={im.marks} big />
        </div>
        <figcaption className="max-w-3xl text-center" onClick={(e) => e.stopPropagation()}>
          {im.caption && <p className="text-parch">{im.caption}</p>}
          <p className="mt-1 text-xs text-dim">
            Screenshot:{" "}
            <a href={im.credit.url} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-parch-2 hover:underline">
              {im.credit.by}
            </a>
            {im.credit.license && <> · {im.credit.license}</>}
          </p>
        </figcaption>
      </figure>
      {many && (
        <div className="mx-auto flex gap-2 pt-3" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => step(-1)} className="btn-ghost px-4 py-2" aria-label="Previous screenshot">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => step(1)} className="btn-ghost px-4 py-2" aria-label="Next screenshot">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>,
    document.body,
  );
}
