import { useState } from "react";

export default function SessionCounter() {
  const [sessionCount, setSessionCount] = useState(0);
  const [targetSessions, setTargetSessions] = useState(4);

  const handleIncrement = () => setSessionCount((prev) => prev + 1);
  const handleDecrement = () =>
    setSessionCount((prev) => (prev > 0 ? prev - 1 : 0));
  const handleReset = () => setSessionCount(0);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 max-w-md mx-auto text-center">
      <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
        Komponen Counter (useState)
      </span>
      <h1 className="text-xl font-bold text-gray-900 mt-3">
        Counter Sesi Les Privat
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Hitung jumlah sesi les atau latihan mandiri yang sudah kamu jalani.
      </p>

      <div className="my-6">
        <div className="text-5xl font-extrabold text-blue-700">
          {sessionCount}
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Target mingguan:{" "}
          <span className="font-semibold text-gray-800">
            {targetSessions} sesi
          </span>
          {sessionCount >= targetSessions && (
            <span className="ml-2 text-emerald-600 font-semibold">
              • Target tercapai
            </span>
          )}
        </p>
      </div>

      <div className="flex justify-center gap-3 mb-5">
        <button
          type="button"
          onClick={handleDecrement}
          className="px-4 py-2 bg-gray-100 text-gray-800 font-bold rounded-lg hover:bg-gray-200 cursor-pointer"
        >
          -1
        </button>
        <button
          type="button"
          onClick={handleIncrement}
          className="px-5 py-2 bg-blue-700 text-white font-bold rounded-lg hover:bg-blue-800 cursor-pointer"
        >
          +1 Sesi
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 cursor-pointer"
        >
          Reset
        </button>
      </div>

      <div className="border-t pt-4 flex items-center justify-center gap-2 text-sm">
        <label htmlFor="sessionTarget" className="text-gray-600">
          Target sesi:
        </label>
        <input
          id="sessionTarget"
          type="number"
          min="1"
          max="20"
          value={targetSessions}
          onChange={(e) => setTargetSessions(Number(e.target.value) || 1)}
          className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
        />
      </div>
    </div>
  );
}