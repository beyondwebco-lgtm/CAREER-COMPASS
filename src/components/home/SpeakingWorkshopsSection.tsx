"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Mic, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkshopEnquiryForm } from "@/components/forms/WorkshopEnquiryForm";

export function SpeakingWorkshopsSection() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setModalOpen(false);
    }
    if (modalOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  return (
    <section className="border-b border-slate-100 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200/80 bg-slate-50/50 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Speaking & Workshops"
              title="Inspiring Minds. Empowering Futures."
              description="Student motivational sessions, career awareness seminars, parent talks, and educator training programmes for schools and colleges."
              align="left"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal"
            >
              <Mic className="h-4 w-4 text-gold" aria-hidden="true" />
              Invite for a Session
            </button>
            <Link
              href="/workshops"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-slate-400"
            >
              <span>Explore Workshops</span>
              <ArrowRight className="h-4 w-4 text-royal" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Dedicated Workshop Enquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Workshop invitation enquiry form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative my-8 w-full max-w-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close workshop invitation form"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy transition-colors hover:bg-slate-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <WorkshopEnquiryForm />
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
