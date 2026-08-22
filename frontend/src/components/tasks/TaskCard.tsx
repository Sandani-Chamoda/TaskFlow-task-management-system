import type { Task } from "@/types/task";
import TaskStatusBadge from "./TaskStatusBadge";

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
}: TaskCardProps) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-base font-bold text-slate-900">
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
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs"
          >
            📅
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
            className="flex-1 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 sm:flex-none"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete?.(task)}
            className="flex-1 rounded-lg border border-red-200 px-3.5 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 sm:flex-none"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}