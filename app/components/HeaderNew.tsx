import Link from "next/link";
import { BriefcaseBusiness, Plus } from "lucide-react";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Suspense } from "react";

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
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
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

        {/* Authentication */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Suspense>
            {/* Signed out */}
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button
                  type="button"
                  className="cursor-pointer rounded-lg px-2 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:px-4"
                >
                  Sign in
                </button>
              </SignInButton>

              <SignUpButton mode="modal">
                <button
                  type="button"
                  className="cursor-pointer rounded-lg bg-violet-500 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-400 sm:px-5"
                >
                  Sign up
                </button>
              </SignUpButton>
            </Show>

            {/* Signed in */}
            <Show when="signed-in">
              <Link
                href="/jobs/new"
                className="hidden items-center gap-2 rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-400 sm:inline-flex"
              >
                <Plus className="h-4 w-4" />
                Add job
              </Link>

              <UserButton />
            </Show>
          </Suspense>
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

        <Suspense>
          <Show when="signed-in">
            <Link
              href="/jobs/new"
              className="ml-auto flex items-center gap-1 whitespace-nowrap px-3 py-3 text-sm font-semibold text-violet-300 sm:hidden"
            >
              <Plus className="h-4 w-4" />
              Add job
            </Link>
          </Show>
        </Suspense>
      </nav>
    </header>
  );
}