export type TaskStatus = "Pending" | "In Progress" | "Completed";

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  status: TaskStatus;
  dueDate?: string;
}

export interface UpdateTaskData {
  title: string;
  description?: string;
  status: TaskStatus;
  dueDate?: string;
}