import type { TaskStatus } from "@/types/task";

interface TaskStatusBadgeProps {
  status: TaskStatus;
}

export default function TaskStatusBadge({
  status,
}: TaskStatusBadgeProps) {
  const styles = {
    Pending:
      "bg-amber-50 text-amber-700 ring-amber-600/20",
    "In Progress":
      "bg-blue-50 text-blue-700 ring-blue-600/20",
    Completed:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  };

  const dots = {
    Pending: "bg-amber-500",
    "In Progress": "bg-blue-500",
    Completed: "bg-emerald-500",
  };

  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${dots[status]}`}
      />

      {status}
    </span>
  );
}