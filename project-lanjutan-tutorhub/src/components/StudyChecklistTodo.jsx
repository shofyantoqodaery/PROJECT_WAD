import { useState } from "react";
import { ErrorMessage, LoadingMessage } from "./StatusMessage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { useFetch } from "@/hooks/useFetch";

export default function StudyChecklistTodo() {
  const { request } = useAuth();
  const { data: todos, error, isLoading, reload, mutate } = useFetch("/todos");
  const [newTask, setNewTask] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [actionError, setActionError] = useState("");

  // Menjalankan aksi ke server dan menampilkan pesan kalau gagal.
  const run = async (action) => {
    setActionError("");
    try {
      await action();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim() || isAdding) return;

    setIsAdding(true);
    await run(async () => {
      const created = await request("/todos", { method: "POST", body: { title: newTask } });
      mutate((list) => [created, ...list]);
      setNewTask("");
    });
    setIsAdding(false);
  };

  const handleToggleTask = (todo) =>
    run(async () => {
      const updated = await request(`/todos/${todo.id}`, {
        method: "PATCH",
        body: { done: !todo.done },
      });
      mutate((list) => list.map((item) => (item.id === updated.id ? updated : item)));
    });

  const handleDeleteTask = (id) =>
    run(async () => {
      await request(`/todos/${id}`, { method: "DELETE" });
      mutate((list) => list.filter((item) => item.id !== id));
    });

  if (isLoading) return <LoadingMessage>Memuat to-do...</LoadingMessage>;
  if (error) return <ErrorMessage message={error.message} onRetry={reload} />;

  return (
    <>
        <h1 className="text-4xl font-bold md:text-5xl">Persiapan les</h1>
        <p className="mt-2 mb-7 text-lg text-muted-foreground">
          Catat soal dan pertanyaan yang mau dibawa ke mentor.
        </p>

        <form onSubmit={handleAddTask} className="mb-4 flex gap-2">
          <Input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            maxLength={200}
            aria-label="Tugas baru"
            placeholder="Contoh: Review materi routing React..."
          />
          <Button type="submit" disabled={isAdding}>
            Tambah
          </Button>
        </form>

        {actionError && (
          <p role="alert" className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
            {actionError}
          </p>
        )}

        {todos.length === 0 ? (
          <p className="rounded-lg bg-secondary p-10 text-center text-muted-foreground">
            Belum ada tugas. Tulis persiapan les pertamamu di atas.
          </p>
        ) : (
          <ul className="divide-y border-y">
            {todos.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <label className="flex min-w-0 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => handleToggleTask(item)}
                    className="size-5 shrink-0 accent-primary"
                  />
                  <span
                    className={
                      item.done
                        ? "min-w-0 break-words text-muted-foreground line-through"
                        : "min-w-0 font-medium break-words"
                    }
                  >
                    {item.title}
                  </span>
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:bg-red-50 hover:text-destructive"
                  aria-label={`Hapus ${item.title}`}
                  onClick={() => handleDeleteTask(item.id)}
                >
                  Hapus
                </Button>
              </li>
            ))}
          </ul>
        )}
    </>
  );
}
