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
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900">
            {task.title}
          </h3>

          {task.description && (
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {task.description}
            </p>
          )}
        </div>

        <TaskStatusBadge status={task.status} />
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-500">
          {task.due_date ? (
            <>
              Due{" "}
              <span className="font-medium text-slate-700">
                {new Date(task.due_date).toLocaleDateString()}
              </span>
            </>
          ) : (
            "No due date"
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit?.(task)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete?.(task)}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}