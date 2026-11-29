import { useState } from "react";

export default function StudyTodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Rangkum materi React Router & SPA", completed: true },
    { id: 2, text: "Latihan query JOIN PostgreSQL", completed: false },
  ]);
  const [inputText, setInputText] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text) return;

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos((currentTodos) => [newTodo, ...currentTodos]);
    setInputText("");
  };

  const handleToggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full">
        Komponen To-Do List (useState)
      </span>
      <h2 className="mb-5 mt-3 text-xl font-bold text-gray-900">Daftar Target Belajar</h2>

      <form onSubmit={handleAddTodo} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Tulis materi yang ingin dirangkum..."
          aria-label="Tugas atau materi belajar"
          className="min-w-0 flex-grow rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Tambah
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500">Belum ada tugas belajar.</p>
      ) : (
        <ul className="space-y-2.5">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3"
            >
              <label className="flex min-w-0 items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  className="w-4 h-4 accent-blue-700"
                />
                <span
                  className={
                    todo.completed
                      ? "break-words text-gray-500 line-through"
                      : "break-words font-medium text-gray-800"
                  }
                >
                  {todo.text}
                </span>
              </label>

              <button
                type="button"
                onClick={() => handleDeleteTodo(todo.id)}
                aria-label={`Hapus tugas: ${todo.text}`}
                className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-50 hover:text-red-800"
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