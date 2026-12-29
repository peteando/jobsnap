import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  WalletCards,
  Target,
} from "lucide-react";

type Job = {
  id: string | number;
  title: string;
  company: string;
  location: string;
  salary: string;
  status: string;
  matchScore?: number | null;
};

type JobCardProps = {
  job: Job;
};

const statusStyles: Record<string, string> = {
  saved: "border-slate-200 bg-slate-100 text-slate-700",
  applied: "border-blue-200 bg-blue-50 text-blue-700",
  interview: "border-amber-200 bg-amber-50 text-amber-800",
  offer: "border-emerald-200 bg-emerald-50 text-emerald-700",
  rejected: "border-rose-200 bg-rose-50 text-rose-700",
};

function getMatchStyles(score: number) {
  if (score >= 80) {
    return {
      text: "text-emerald-700",
      bar: "bg-emerald-500",
      background: "bg-emerald-50",
    };
  }

  if (score >= 65) {
    return {
      text: "text-blue-700",
      bar: "bg-blue-500",
      background: "bg-blue-50",
    };
  }

  if (score >= 50) {
    return {
      text: "text-amber-700",
      bar: "bg-amber-500",
      background: "bg-amber-50",
    };
  }

  return {
    text: "text-rose-700",
    bar: "bg-rose-500",
    background: "bg-rose-50",
  };
}

export default function JobCard({ job }: JobCardProps) {
  const statusClass =
    statusStyles[job.status.toLowerCase()] ??
    "border-violet-200 bg-violet-50 text-violet-700";

  const matchScore =
    typeof job.matchScore === "number" &&
    Number.isFinite(job.matchScore)
      ? Math.max(0, Math.min(100, job.matchScore))
      : null;

  const matchStyles =
    matchScore !== null
      ? getMatchStyles(matchScore)
      : null;

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-4"
    >
      <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 group-hover:border-violet-300 group-hover:shadow-md">

        {/* Job header */}

        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <BriefcaseBusiness
                className="h-5 w-5"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <p className="break-words text-sm font-medium text-slate-500">
                {job.company}
              </p>

              <h2 className="mt-1 break-words text-xl font-semibold tracking-tight text-slate-900">
                {job.title}
              </h2>
            </div>
          </div>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition group-hover:bg-violet-50 group-hover:text-violet-700">
            <ArrowUpRight
              className="h-4 w-4"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Location and salary */}

        <div className="mb-6 mt-6 space-y-3 text-sm text-slate-600">
          <div className="flex items-start gap-2">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <span className="min-w-0 break-words">
              {job.location || "Location not listed"}
            </span>
          </div>

          <div className="flex items-start gap-2">
            <WalletCards
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <span className="min-w-0 break-words font-medium text-slate-800">
              {job.salary || "Salary not listed"}
            </span>
          </div>
        </div>

        {/* Resume match score */}

        <div className="mt-auto">

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between gap-3">

              <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Target
                  className="h-4 w-4 text-violet-500"
                  aria-hidden="true"
                />

                <span>Resume match</span>
              </div>

              {matchScore !== null && matchStyles ? (
                <span
                  className={`rounded-lg px-2.5 py-1 text-sm font-bold ${matchStyles.text} ${matchStyles.background}`}
                >
                  {matchScore}%
                </span>
              ) : (
                <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-500">
                  Not analysed
                </span>
              )}
            </div>

            {/* Match progress bar */}

            <div
              className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
              aria-hidden="true"
            >
              {matchScore !== null && matchStyles && (
                <div
                  className={`h-full rounded-full transition-all duration-500 ${matchStyles.bar}`}
                  style={{
                    width: `${matchScore}%`,
                  }}
                />
              )}
            </div>
          </div>

          {/* Application status and link */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">

            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusClass}`}
            >
              <span
                className="mr-2 h-1.5 w-1.5 rounded-full bg-current"
                aria-hidden="true"
              />

              {job.status}
            </span>

            <span className="text-sm font-medium text-slate-600 transition group-hover:text-violet-700">
              View job
            </span>

          </div>
        </div>
      </article>
    </Link>
  );
}