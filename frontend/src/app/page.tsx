"use client";

import { useEffect, useMemo, useState } from "react";

import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "@/lib/api";

import type {
  CreateTaskData,
  Task,
  TaskStatus,
} from "@/types/task";

import TaskCard from "@/components/tasks/TaskCard";
import TaskForm from "@/components/tasks/TaskForm";
import StatCard from "@/components/tasks/StatCard";

type FilterStatus = "All" | TaskStatus;

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] =
    useState<Task | null>(null);

  const [filter, setFilter] =
    useState<FilterStatus>("All");

  const [deletingTask, setDeletingTask] =
    useState<Task | null>(null);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTasks();

      setTasks(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleOpenCreate = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleOpenEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleSubmit = async (
    data: CreateTaskData
  ) => {
    if (editingTask) {
      const updatedTask = await updateTask(
        editingTask.id,
        data
      );

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === updatedTask.id
            ? updatedTask
            : task
        )
      );
    } else {
      const newTask = await createTask(data);

      setTasks((currentTasks) => [
        newTask,
        ...currentTasks,
      ]);
    }

    handleCloseForm();
  };

  const handleDelete = async () => {
    if (!deletingTask) {
      return;
    }

    try {
      await deleteTask(deletingTask.id);

      setTasks((currentTasks) =>
        currentTasks.filter(
          (task) => task.id !== deletingTask.id
        )
      );

      setDeletingTask(null);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to delete task."
      );

      setDeletingTask(null);
    }
  };

  const filteredTasks = useMemo(() => {
    if (filter === "All") {
      return tasks;
    }

    return tasks.filter(
      (task) => task.status === filter
    );
  }, [tasks, filter]);

  const pendingCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              TaskFlow
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your tasks efficiently
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            + New Task
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Statistics */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="All Tasks"
            value={tasks.length}
          />

          <StatCard
            label="Pending"
            value={pendingCount}
          />

          <StatCard
            label="In Progress"
            value={inProgressCount}
          />

          <StatCard
            label="Completed"
            value={completedCount}
          />
        </section>

        {/* Task section */}
        <section className="mt-8">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Your Tasks
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Stay on top of your work
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  "All",
                  "Pending",
                  "In Progress",
                  "Completed",
                ] as FilterStatus[]
              ).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    filter === status
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 flex items-center justify-between gap-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={() => setError("")}
                className="text-sm font-medium text-red-700 hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <p className="text-sm text-slate-500">
                Loading tasks...
              </p>
            </div>
          )}

          {/* Empty */}
          {!loading &&
            !error &&
            filteredTasks.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600">
                  ✓
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                  {filter === "All"
                    ? "No tasks yet"
                    : `No ${filter.toLowerCase()} tasks`}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                  {filter === "All"
                    ? "Create your first task to start managing your work."
                    : "There are no tasks with this status."}
                </p>

                {filter === "All" && (
                  <button
                    type="button"
                    onClick={handleOpenCreate}
                    className="mt-5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    Create your first task
                  </button>
                )}
              </div>
            )}

          {/* Tasks */}
          {!loading &&
            filteredTasks.length > 0 && (
              <div className="space-y-4">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={handleOpenEdit}
                    onDelete={setDeletingTask}
                  />
                ))}
              </div>
            )}
        </section>
      </div>

      {/* Create/Edit Modal */}
      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={handleSubmit}
          onCancel={handleCloseForm}
        />
      )}

      {/* Delete Confirmation */}
      {deletingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
              !
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Delete task?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-700">
                &quot;{deletingTask.title}&quot;
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingTask(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}