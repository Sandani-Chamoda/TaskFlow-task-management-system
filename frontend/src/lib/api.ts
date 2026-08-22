import type {
  CreateTaskData,
  Task,
  UpdateTaskData,
} from "@/types/task";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

const handleResponse = async <T>(
  response: Response
): Promise<T> => {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Something went wrong"
    );
  }

  return result;
};

export const getTasks = async (): Promise<Task[]> => {
  const response = await fetch(`${API_URL}/tasks`, {
    method: "GET",
    cache: "no-store",
  });

  const result =
    await handleResponse<ApiResponse<Task[]>>(response);

  return result.data;
};

export const getTask = async (
  id: number
): Promise<Task> => {
  const response = await fetch(
    `${API_URL}/tasks/${id}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  const result =
    await handleResponse<ApiResponse<Task>>(response);

  return result.data;
};

export const createTask = async (
  taskData: CreateTaskData
): Promise<Task> => {
  const response = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taskData),
  });

  const result =
    await handleResponse<ApiResponse<Task>>(response);

  return result.data;
};

export const updateTask = async (
  id: number,
  taskData: UpdateTaskData
): Promise<Task> => {
  const response = await fetch(
    `${API_URL}/tasks/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(taskData),
    }
  );

  const result =
    await handleResponse<ApiResponse<Task>>(response);

  return result.data;
};

export const deleteTask = async (
  id: number
): Promise<Task> => {
  const response = await fetch(
    `${API_URL}/tasks/${id}`,
    {
      method: "DELETE",
    }
  );

  const result =
    await handleResponse<ApiResponse<Task>>(response);

  return result.data;
};