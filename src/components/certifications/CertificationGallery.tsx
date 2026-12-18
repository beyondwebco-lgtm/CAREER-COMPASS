"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import {
  ExternalLink,
  FileText,
  Info,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import type { CertificationItem } from "@/data/certifications";

export function CertificationGallery({
  items,
  showAllDetails = true,
}: {
  items: CertificationItem[];
  showAllDetails?: boolean;
}) {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveCert(null);
        setZoom(1);
      }
    }
    if (activeCert) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeCert]);

  function openPreview(cert: CertificationItem) {
    setZoom(1);
    setActiveCert(cert);
  }

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert) => (
          <article
            key={cert.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white transition-colors hover:border-slate-300"
          >
            {/* Uncropped Certificate Thumbnail */}
            <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden border-b border-slate-100 bg-slate-50/70 p-2.5">
              <button
                type="button"
                onClick={() => openPreview(cert)}
                aria-label={`Preview ${cert.title} certificate`}
                className="relative flex h-full w-full cursor-zoom-in items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-royal"
              >
                <Image
                  src={cert.imageSrc}
                  alt={`${cert.title} certificate issued by ${cert.institution}`}
                  width={cert.imageWidth}
                  height={cert.imageHeight}
                  className="max-h-full max-w-full rounded object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </button>
            </div>

            {/* Metadata & Actions */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="font-heading text-base font-bold text-navy">
                {cert.title}
              </h3>

              <p className="mt-1 text-xs font-semibold text-royal sm:text-sm">
                {cert.institution}
              </p>

              {(cert.date || cert.duration) && (
                <p className="mt-1 text-xs text-muted">
                  {[cert.date, cert.duration].filter(Boolean).join(" · ")}
                </p>
              )}

              {showAllDetails && (
                <>
                  {cert.platformOrProgram && (
                    <p className="mt-2 text-xs text-muted">
                      {cert.platformOrProgram}
                    </p>
                  )}
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {cert.description}
                  </p>
                  {cert.trainer && (
                    <p className="mt-2 text-xs font-medium text-navy">
                      Trainer: {cert.trainer}
                    </p>
                  )}
                  {cert.topics && cert.topics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cert.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-ink"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </>
              )}

              <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-3.5">
                <button
                  type="button"
                  onClick={() => openPreview(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-royal"
                >
                  <ZoomIn className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                  Preview Certificate
                </button>
                {cert.pdfSrc && (
                  <a
                    href={cert.pdfSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-royal transition-colors hover:text-navy"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Compliance & Endorsement Disclaimer */}
      <p className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
        <span>
          Training and learning certificates from platforms such as iGOT Karmayogi
          and Samagra Shiksha reflect continuous professional development completed
          by Lakshmi Prasad K S and do not imply government endorsement or official
          affiliation of Pick My Career or Career Compass.
        </span>
      </p>

      {/* Accessible Full-Screen Lightbox with Zoom */}
      <AnimatePresence>
        {activeCert && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} certificate preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-navy/95 backdrop-blur-sm"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-4 py-3 text-white sm:px-6">
              <div className="min-w-0">
                <h3 className="truncate font-heading text-base font-bold sm:text-lg">
                  {activeCert.title}
                </h3>
                <p className="truncate text-xs text-slate-300">
                  {activeCert.institution}
                  {activeCert.date ? ` · ${activeCert.date}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-[46px] text-center text-xs font-semibold text-gold">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-40"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                {activeCert.pdfSrc && (
                  <a
                    href={activeCert.pdfSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-gold px-3 text-xs font-bold text-navy transition-colors hover:bg-gold-light"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Open Original PDF</span>
                    <span className="sm:hidden">PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setActiveCert(null);
                    setZoom(1);
                  }}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Zoom Canvas */}
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setActiveCert(null);
                  setZoom(1);
                }
              }}
              className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
            >
              <m.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "center center",
                }}
                className="transition-transform duration-150"
              >
                <Image
                  src={activeCert.imageSrc}
                  alt={`${activeCert.title} full certificate`}
                  width={activeCert.imageWidth}
                  height={activeCert.imageHeight}
                  className="max-h-[82vh] w-auto max-w-[92vw] rounded-lg bg-white object-contain shadow-2xl"
                />
              </m.div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
