"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, CheckCircle2, Mic, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkshopEnquiryForm } from "@/components/forms/WorkshopEnquiryForm";

const PROGRAM_HIGHLIGHTS = [
  "Student motivational sessions",
  "Career awareness programs",
  "School and college workshops",
  "Parent awareness sessions",
  "Science awareness programs",
  "Teacher development workshops",
  "Confidence-building sessions",
  "Educational planning discussions",
];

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
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-navy/5 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Speaking & Training"
                title="Inspiring Minds. Empowering Futures."
                description="Pick My Career & Career Compass aim to empower learners and educational communities through meaningful conversations, practical guidance and motivational learning experiences."
                align="left"
              />

              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-royal"
                >
                  <Mic className="h-4 w-4 text-gold" aria-hidden="true" />
                  Invite Lakshmi Prasad for a Session
                </button>
                <Link
                  href="/workshops"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-royal hover:bg-surface"
                >
                  Explore Workshops
                  <ArrowRight className="h-4 w-4 text-royal" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-surface p-6">
                <h3 className="font-heading text-base font-bold uppercase tracking-wider text-navy">
                  Program Formats
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {PROGRAM_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-ink"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-royal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy shadow-sm transition-colors hover:bg-surface"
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
