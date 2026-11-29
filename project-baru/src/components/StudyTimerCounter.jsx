import { useState } from "react";

export default function StudyTimerCounter() {
  const [sessions, setSessions] = useState(0);
  const [target, setTarget] = useState(4);

  const increment = () => setSessions((prev) => prev + 1);
  const decrement = () => setSessions((prev) => (prev > 0 ? prev - 1 : 0));
  const reset = () => setSessions(0);
  const updateTarget = (event) => {
    const value = Number(event.target.value);
    setTarget(Math.min(12, Math.max(1, value || 1)));
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8">
      <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
        Komponen Counter (useState)
      </span>
      <h2 className="mt-3 text-xl font-bold text-gray-900">Tracker Sesi Belajar</h2>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        Catat berapa blok belajar (25 menit) yang sudah kamu selesaikan.
      </p>

      <div className="my-7 rounded-xl bg-blue-50 px-5 py-6">
        <div className="text-5xl font-extrabold tabular-nums text-blue-700" aria-live="polite">
          {sessions}
        </div>
        <p className="mt-2 text-sm text-gray-600">
          Target harian: <span className="font-semibold text-gray-800">{target} sesi</span>
          {sessions >= target && (
            <span className="mt-2 block font-semibold text-green-700">Target tercapai!</span>
          )}
        </p>
      </div>

      <div className="mb-6 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={decrement}
          className="rounded-lg bg-gray-100 px-4 py-2.5 font-semibold text-gray-800 transition hover:bg-gray-200"
        >
          -1 Sesi
        </button>
        <button
          type="button"
          onClick={increment}
          className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-800"
        >
          +1 Sesi
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-red-50 px-4 py-2.5 font-semibold text-red-700 transition hover:bg-red-100"
        >
          Reset
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 border-t border-gray-200 pt-5 text-sm">
        <label htmlFor="targetInput" className="text-gray-600">Target sesi:</label>
        <input
          id="targetInput"
          type="number"
          min="1"
          max="12"
          value={target}
          onChange={updateTarget}
          className="w-20 rounded-lg border border-gray-300 px-2 py-2 text-center outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>
    </div>
  );
}