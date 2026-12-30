import { useState } from "react";
import { ErrorMessage, LoadingMessage } from "./StatusMessage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
    <Card className="mx-auto max-w-2xl">
      <CardContent>
        <h1 className="mb-4 text-xl font-bold">To-Do List Persiapan Les &amp; Materi</h1>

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
          <p className="py-6 text-center text-sm text-muted-foreground">
            Belum ada tugas. Tulis persiapan les pertamamu di atas.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {todos.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-lg border bg-background p-3"
              >
                <label className="flex min-w-0 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => handleToggleTask(item)}
                    className="size-4 shrink-0 accent-primary"
                  />
                  <span
                    className={
                      item.done
                        ? "min-w-0 text-sm break-words text-muted-foreground line-through"
                        : "min-w-0 text-sm font-medium break-words"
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
      </CardContent>
    </Card>
  );
}
