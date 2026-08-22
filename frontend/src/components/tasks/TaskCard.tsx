import type { Task } from "@/types/task";
import TaskStatusBadge from "./TaskStatusBadge";

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  index?: number;
}

const statusTheme = {
  Pending: {
    stripe: "before:bg-amber-400",
    glow: "hover:shadow-[0_14px_32px_rgba(245,158,11,0.14)]",
    iconBg: "bg-amber-50 text-amber-600",
  },
  "In Progress": {
    stripe: "before:bg-sky-400",
    glow: "hover:shadow-[0_14px_32px_rgba(14,165,233,0.14)]",
    iconBg: "bg-sky-50 text-sky-600",
  },
  Completed: {
    stripe: "before:bg-emerald-400",
    glow: "hover:shadow-[0_14px_32px_rgba(16,185,129,0.14)]",
    iconBg: "bg-emerald-50 text-emerald-600",
  },
};

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  index = 0,
}: TaskCardProps) {
  const theme = statusTheme[task.status];
  const isCompleted = task.status === "Completed";

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      className={`task-enter group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition duration-300 before:absolute before:inset-y-0 before:left-0 before:w-1 before:content-[''] hover:-translate-y-0.5 sm:p-6 ${theme.stripe} ${theme.glow}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3
            className={`break-words text-base font-bold tracking-tight transition ${
              isCompleted
                ? "text-slate-400 line-through decoration-slate-300"
                : "text-slate-900"
            }`}
          >
            {task.title}
          </h3>

          {task.description ? (
            <p className="mt-2 break-words text-sm leading-6 text-slate-500">
              {task.description}
            </p>
          ) : (
            <p className="mt-2 text-sm italic text-slate-400">
              No description provided
            </p>
          )}
        </div>

        <div className="shrink-0">
          <TaskStatusBadge status={task.status} />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-sm text-slate-500">
          <span
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${theme.iconBg}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <rect x="3" y="4" width="18" height="18" rx="3" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </span>

          <span>
            {task.due_date ? (
              <>
                Due{" "}
                <span className="font-semibold text-slate-700">
                  {new Date(
                    task.due_date
                  ).toLocaleDateString()}
                </span>
              </>
            ) : (
              "No due date"
            )}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit?.(task)}
            className="flex-1 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 active:scale-[0.97] sm:flex-none"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete?.(task)}
            className="flex-1 rounded-lg border border-red-200 px-3.5 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 active:scale-[0.97] sm:flex-none"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}