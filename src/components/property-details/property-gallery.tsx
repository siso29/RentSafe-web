"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Building2, ChevronLeft, ChevronRight, Expand, Home, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertyType } from "@/types/property";

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface PropertyGalleryProps {
  title: string;
  propertyType: PropertyType;
  images: GalleryImage[];
}

export function PropertyGallery({
  title,
  propertyType,
  images,
}: PropertyGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const count = images.length;
  const safeIndex = count > 0 ? Math.min(selectedIndex, count - 1) : 0;
  const PlaceholderIcon = propertyType === "apartment" ? Building2 : Home;

  useEffect(() => {
    if (!lightboxOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowRight" && count > 1) {
        setSelectedIndex((prev) => (prev + 1) % count);
      } else if (event.key === "ArrowLeft" && count > 1) {
        setSelectedIndex((prev) => (prev - 1 + count) % count);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [lightboxOpen, count]);

  if (count === 0) {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-slate-100 to-slate-200/70 text-slate-400 sm:aspect-[21/9]">
        <PlaceholderIcon className="h-12 w-12" aria-hidden="true" />
        <p className="text-sm font-medium text-muted">
          No photographs supplied for this illustrative listing
        </p>
      </div>
    );
  }

  function showPrevious() {
    setSelectedIndex((prev) => (prev - 1 + count) % count);
  }

  function showNext() {
    setSelectedIndex((prev) => (prev + 1) % count);
  }

  return (
    <>
      <div className="space-y-2.5">
        <div
          className={cn(
            "grid gap-3",
            count > 1 && "md:grid-cols-[1.5fr_1fr]",
          )}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-slate-100 md:aspect-[16/9]">
            <Image
              src={images[safeIndex].url}
              alt={images[safeIndex].alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 80vw"
              className="object-cover"
            />

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full view of ${title} photographs`}
              className="absolute bottom-3 right-3 inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-border/80 bg-surface/95 px-3.5 text-xs font-semibold text-navy shadow-[var(--shadow-subtle)] transition-colors hover:bg-surface cursor-pointer"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              {count > 1 ? `View all ${count} photos` : "View photo"}
            </button>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border/80 bg-surface/90 text-navy shadow-[var(--shadow-subtle)] hover:bg-surface md:hidden cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border/80 bg-surface/90 text-navy shadow-[var(--shadow-subtle)] hover:bg-surface md:hidden cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="absolute bottom-3 left-3 rounded-full bg-navy/75 px-2.5 py-1 text-xs font-medium text-white md:hidden">
                  {safeIndex + 1} / {count}
                </span>
              </>
            )}
          </div>

          {count > 1 && (
            <div className="hidden grid-cols-2 gap-3 md:grid">
              {images.slice(1, 5).map((img, idx) => {
                const realIdx = idx + 1;
                return (
                  <button
                    key={img.url + realIdx}
                    type="button"
                    onClick={() => {
                      setSelectedIndex(realIdx);
                      setLightboxOpen(true);
                    }}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-slate-100 cursor-pointer"
                    aria-label={`View photo ${realIdx + 1}`}
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      sizes="25vw"
                      className="object-cover transition-transform duration-200 hover:scale-[1.03]"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <p className="text-xs text-muted">
          Illustrative architectural visual — not a photograph of an active rental unit.
        </p>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy/92 p-4 sm:p-8"
        >
          <div className="flex w-full max-w-5xl items-center justify-between pb-4 text-white">
            <p className="text-sm font-medium">
              {title}
              {count > 1 && (
                <span className="ml-2 text-slate-300">
                  ({safeIndex + 1} of {count})
                </span>
              )}
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photo viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl bg-black/40">
            <Image
              src={images[safeIndex].url}
              alt={images[safeIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {count > 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {images.map((img, idx) => (
                <button
                  key={img.url + idx}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Select photo ${idx + 1}`}
                  aria-current={idx === safeIndex ? "true" : undefined}
                  className={cn(
                    "relative h-14 w-20 overflow-hidden rounded-lg border-2 transition-opacity cursor-pointer",
                    idx === safeIndex
                      ? "border-white opacity-100"
                      : "border-transparent opacity-60 hover:opacity-90",
                  )}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
