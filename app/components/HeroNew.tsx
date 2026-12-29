import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarCheck,
  Sparkles,
  Target,
} from "lucide-react";
import AddJobModal from "./AddJobModal";

export default function HeroNew() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#080b16]">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-48 h-[520px] w-[520px] rounded-full bg-violet-700/20 blur-[140px]" />

        <div className="absolute -right-48 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[150px]" />

        <div className="absolute bottom-[-300px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-700/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-20">
        {/* Left content */}
        <div className="flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-sm font-medium text-violet-300">
            <Sparkles className="h-4 w-4" />
            AI-powered job search workspace
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Turn job hunting into{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              forward momentum.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Paste any job ad. JobSnap organises the details, measures your fit
            and keeps every application moving in one clear pipeline.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <AddJobModal />

            <Link
              href="/applications"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
            >
              View applications
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Statistics */}
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <Stat
              icon={<BriefcaseBusiness className="h-4 w-4" />}
              value="6"
              label="active jobs"
            />

            <Stat
              icon={<Target className="h-4 w-4" />}
              value="85%"
              label="average match"
            />

            <Stat
              icon={<CalendarCheck className="h-4 w-4" />}
              value="1"
              label="interview booked"
            />
          </div>
        </div>

        {/* Best match card */}
        <div className="flex items-center">
          <article className="w-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-400/10 text-violet-300">
                  <Sparkles className="h-4 w-4" />
                </span>

                Best match today
              </div>

              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                91% match
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white shadow-lg shadow-violet-950/30">
                  EG
                </div>

                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-white">
                    AI Product Engineer
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    EMBR Group · Melbourne
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/[0.06] bg-white/[0.05] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Why you match
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-200">
                  Your Next.js, TypeScript and OpenAI experience aligns with the
                  core product requirements.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-slate-400">Saved today</span>

                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
                >
                  View match
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

type StatProps = {
  icon: ReactNode;
  value: string;
  label: string;
};

function Stat({ icon, value, label }: StatProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-sm">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
        {icon}
      </span>

      <p className="text-sm text-slate-400">
        <strong className="mr-1 font-semibold text-white">{value}</strong>
        {label}
      </p>
    </div>
  );
}