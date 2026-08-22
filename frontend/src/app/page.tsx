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
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [filter, setFilter] = useState<FilterStatus>("All");
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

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

  const handleSubmit = async (data: CreateTaskData) => {
    try {
      setError("");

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
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to save task."
      );

      throw error;
    }
  };

  const handleDelete = async () => {
    if (!deletingTask) {
      return;
    }

    try {
      setError("");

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
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">
                T
              </div>

              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                TaskFlow
              </h1>
            </div>

            <p className="mt-1 hidden text-sm text-slate-500 sm:block">
              Manage your tasks efficiently
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
          >
            + New Task
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Welcome */}
        <section className="mb-7">
          <p className="text-sm font-medium text-slate-500">
            Overview
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Your workspace
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Keep track of your work and stay organized.
          </p>
        </section>

        {/* Statistics */}
        <section
          aria-label="Task statistics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <StatCard
            label="All Tasks"
            value={tasks.length}
            description="Total tasks"
          />

          <StatCard
            label="Pending"
            value={pendingCount}
            description="Waiting to start"
          />

          <StatCard
            label="In Progress"
            value={inProgressCount}
            description="Currently working"
          />

          <StatCard
            label="Completed"
            value={completedCount}
            description="Finished tasks"
          />
        </section>

        {/* Tasks */}
        <section className="mt-8">
          <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Your Tasks
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredTasks.length}{" "}
                {filteredTasks.length === 1
                  ? "task"
                  : "tasks"}{" "}
                displayed
              </p>
            </div>

            {/* Filters */}
            <div
              className="flex flex-wrap gap-2"
              aria-label="Filter tasks"
            >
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
                  aria-pressed={filter === status}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    filter === status
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-red-800">
                  Something went wrong
                </p>

                <p className="mt-0.5 text-sm text-red-600">
                  {error}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={loadTasks}
                  className="text-sm font-semibold text-red-700 hover:underline"
                >
                  Try again
                </button>

                <button
                  type="button"
                  onClick={() => setError("")}
                  className="text-sm font-medium text-red-600 hover:underline"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="h-5 w-2/5 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-4/5 rounded bg-slate-100" />
                  <div className="mt-6 h-px bg-slate-100" />
                  <div className="mt-4 h-4 w-1/4 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          )}

          {/* Empty */}
          {!loading &&
            !error &&
            filteredTasks.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-500">
                  ✓
                </div>

                <h3 className="mt-5 font-semibold text-slate-900">
                  {filter === "All"
                    ? "No tasks yet"
                    : `No ${filter.toLowerCase()} tasks`}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  {filter === "All"
                    ? "Create your first task to start managing your work."
                    : "There are no tasks with this status."}
                </p>

                {filter === "All" && (
                  <button
                    type="button"
                    onClick={handleOpenCreate}
                    className="mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                  >
                    Create your first task
                  </button>
                )}
              </div>
            )}

          {/* Tasks */}
          {!loading && filteredTasks.length > 0 && (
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-task-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-lg font-bold text-red-600">
              !
            </div>

            <h2
              id="delete-task-title"
              className="mt-4 text-xl font-bold text-slate-900"
            >
              Delete task?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-700">
                &quot;{deletingTask.title}&quot;
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeletingTask(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.98]"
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