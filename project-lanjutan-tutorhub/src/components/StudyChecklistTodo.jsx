import { useState } from "react";

export default function StudyChecklistTodo() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Siapkan soal latihan Flexbox & CSS Grid", done: true },
    { id: 2, title: "Catat pertanyaan materi relasi SQL sebelum les", done: false },
  ]);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    setTodos((prev) => [
      { id: Date.now(), title: newTask.trim(), done: false },
      ...prev,
    ]);
    setNewTask("");
  };

  const handleToggleTask = (id) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleDeleteTask = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
      <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full">
        Komponen To-Do List (useState)
      </span>
      <h1 className="text-xl font-bold text-gray-900 mt-3 mb-4">
        To-Do List Persiapan Les &amp; Materi
      </h1>

      <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Contoh: Review materi routing React..."
          className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 cursor-pointer"
        >
          Tambah
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="text-center text-gray-400 py-6 text-sm">
          Belum ada item pada daftar persiapan les.
        </p>
      ) : (
        <ul className="space-y-2.5">
          {todos.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100"
            >
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => handleToggleTask(item.id)}
                  className="w-4 h-4 accent-blue-700"
                />
                <span
                  className={
                    item.done
                      ? "line-through text-gray-400 text-sm"
                      : "text-gray-800 font-medium text-sm"
                  }
                >
                  {item.title}
                </span>
              </label>

              <button
                type="button"
                onClick={() => handleDeleteTask(item.id)}
                className="text-xs text-red-600 hover:text-red-800 font-semibold px-2 py-1 cursor-pointer"
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}