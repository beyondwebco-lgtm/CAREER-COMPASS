import Link from "next/link";
import { Compass } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-surface px-4 py-20">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-heading text-2xl font-extrabold text-navy">
          Page Not Found
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          The page you are looking for could not be found. Return to the{" "}
          {SITE_CONFIG.brandName} homepage or explore our guidance services.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
