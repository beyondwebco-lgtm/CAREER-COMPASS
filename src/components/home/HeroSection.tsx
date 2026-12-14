import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, Compass } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { CompassSlowSpin, HeroReveal } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  const trustLabels = [
    "Pick My Career · Career Guidance & Counselling",
    "Supported by Career Compass",
    "Students, Parents & Professionals",
  ];

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Subtle layered architectural gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(22,73,163,0.42),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(244,185,66,0.08),transparent_50%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <HeroReveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold sm:text-xs">
              <Compass className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              CERTIFIED CAREER COUNSELLOR &amp; EDUCATOR
            </p>
          </HeroReveal>

          <HeroReveal>
            <h1 className="mt-5 font-heading text-[2rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Your Potential.
              <span className="mt-1 block">Your Passion.</span>
              <span className="mt-1 block text-gold">Your Right Career.</span>
            </h1>
          </HeroReveal>

          <HeroReveal>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Discover your strengths, identify your interests and make informed
              career decisions with personalised guidance from{" "}
              <span className="font-semibold text-white">
                {SITE_CONFIG.consultantName}
              </span>
              .
            </p>
          </HeroReveal>

          <HeroReveal>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="#next-pathways"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-gold-light sm:text-base"
              >
                Discover Your Career Path
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#book-consultation"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-gold/60 hover:bg-white/10 sm:text-base"
              >
                <CalendarCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                Book a Consultation
              </Link>
            </div>
          </HeroReveal>

          <HeroReveal>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-xs font-medium text-slate-200 sm:text-sm">
              {trustLabels.map((label) => (
                <li key={label} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </HeroReveal>
        </div>

        {/* Right Column — Extracted Portrait + Compass Backdrop + Floating Credential Card */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-5 lg:max-w-none">
          <HeroReveal className="relative w-full max-w-[440px]">
            {/* Slow Rotating Compass Rings behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <CompassSlowSpin className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]">
                <svg
                  viewBox="0 0 400 400"
                  fill="none"
                  className="h-full w-full opacity-35"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="186"
                    stroke="#F4B942"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="150"
                    stroke="#60A5FA"
                    strokeWidth="1"
                  />
                  <path
                    d="M200 6V24M200 376V394M6 200H24M376 200H394"
                    stroke="#F4B942"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </CompassSlowSpin>
            </div>

            {/* Studio Portrait Frame */}
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-royal/30 via-navy-light/50 to-navy pt-6 shadow-2xl shadow-black/40">
              <div className="relative mx-auto flex justify-center px-4">
                <Image
                  src="/images/consultant/lakshmi-prasad-portrait.webp"
                  alt="Lakshmi Prasad K S, Career Counsellor, Educator, Motivational Speaker and Certified Trainer"
                  width={460}
                  height={511}
                  priority
                  className="h-auto w-full max-w-[360px] object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                />
              </div>

              {/* Floating Credential Card */}
              <div className="mx-3 mb-3 rounded-2xl border border-gold/30 bg-navy/95 p-4 shadow-xl backdrop-blur-md sm:mx-5 sm:mb-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <div>
                    <p className="font-heading text-base font-bold text-white sm:text-lg">
                      {SITE_CONFIG.consultantName}
                    </p>
                    <p className="text-xs font-semibold text-gold sm:text-sm">
                      {SITE_CONFIG.qualifications}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {SITE_CONFIG.primaryDesignation}
                    </p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 items-center rounded-lg bg-gold/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                    Chittoor, AP
                  </span>
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}
