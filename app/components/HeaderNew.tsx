import Link from "next/link";
import { BriefcaseBusiness, ChevronDown, Plus } from "lucide-react";

const navigation = [
  {
    label: "Applications",
    href: "/applications",
  },
  {
    label: "Resumes",
    href: "/resume",
  },
  {
    label: "Insights",
    href: "/insights",
  },
];

export default function HeaderNew() {
  return (
    <header className="relative z-50 border-b border-white/10 bg-[#080b16]">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="JobSnap home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-white shadow-lg shadow-violet-950/30">
            <BriefcaseBusiness className="h-5 w-5" />
          </span>

          <span className="text-xl font-semibold tracking-[-0.03em] text-white">
            Job<span className="text-violet-400">Snap</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link
            href="/jobs/new"
            className="hidden items-center gap-2 rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-400 sm:inline-flex"
          >
            <Plus className="h-4 w-4" />
            Add job
          </Link>

          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-1.5 pr-3 text-sm text-white transition hover:bg-white/10"
            aria-label="Open user menu"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-semibold text-white">
              PA
            </span>

            <span className="hidden font-medium lg:inline">Peter</span>

            <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <nav
        className="flex overflow-x-auto border-t border-white/[0.06] px-4 md:hidden"
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="whitespace-nowrap px-3 py-3 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            {item.label}
          </Link>
        ))}

        <Link
          href="/jobs/new"
          className="ml-auto flex items-center gap-1 whitespace-nowrap px-3 py-3 text-sm font-semibold text-violet-300 sm:hidden"
        >
          <Plus className="h-4 w-4" />
          Add job
        </Link>
      </nav>
    </header>
  );
}

