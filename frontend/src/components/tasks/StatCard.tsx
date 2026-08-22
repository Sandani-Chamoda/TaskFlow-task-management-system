interface StatCardProps {
  label: string;
  value: number;
  description: string;
  tone?: "ink" | "amber" | "sky" | "emerald";
}

const toneStyles = {
  ink: {
    icon: "from-slate-700 to-slate-900 shadow-slate-900/25",
    glow: "bg-slate-200",
    ring: "group-hover:border-slate-300",
  },
  amber: {
    icon: "from-amber-400 to-amber-600 shadow-amber-500/30",
    glow: "bg-amber-100",
    ring: "group-hover:border-amber-200",
  },
  sky: {
    icon: "from-sky-400 to-sky-600 shadow-sky-500/30",
    glow: "bg-sky-100",
    ring: "group-hover:border-sky-200",
  },
  emerald: {
    icon: "from-emerald-500 to-emerald-600 shadow-emerald-500/30",
    glow: "bg-emerald-100",
    ring: "group-hover:border-emerald-200",
  },
};

export default function StatCard({
  label,
  value,
  description,
  tone = "emerald",
}: StatCardProps) {
  const t = toneStyles[tone];

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(15,23,42,0.10)] ${t.ring}`}
    >
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full ${t.glow} opacity-0 blur-2xl transition duration-500 group-hover:opacity-60`}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {label}
          </p>

          <p
            style={{ fontFamily: "var(--font-display)" }}
            className="mt-2 text-4xl font-bold tracking-tight text-slate-900 tabular-nums"
          >
            {value}
          </p>

          <p className="mt-1.5 text-xs font-medium text-slate-400">
            {description}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-sm transition duration-300 group-hover:scale-110 ${t.icon}`}
        >
          {value}
        </div>
      </div>
    </div>
  );
}