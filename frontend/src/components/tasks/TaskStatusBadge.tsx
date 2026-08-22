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

  return (
    <span
      className={`inline-flex w-fit shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}
    >
      {status}
    </span>
  );
}