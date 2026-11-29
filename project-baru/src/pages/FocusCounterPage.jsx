import StudyTimerCounter from "../components/StudyTimerCounter";

export default function FocusCounterPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-10">
      <p className="mb-2 text-center text-sm font-semibold uppercase tracking-wide text-blue-700">
        Progres harian
      </p>
      <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
        Sesi Fokus
      </h1>
      <p className="mb-8 text-center text-gray-600">
        Hitung blok belajar 25 menit dan pantau targetmu.
      </p>
      <StudyTimerCounter />
    </section>
  );
}