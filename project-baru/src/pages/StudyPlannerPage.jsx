import StudyTodoList from "../components/StudyTodoList";

export default function StudyPlannerPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-10">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
        Rencana belajar
      </p>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Target Belajar</h1>
      <p className="mb-8 text-gray-600">
        Catat tugas dan materi yang ingin kamu selesaikan.
      </p>
      <StudyTodoList />
    </section>
  );
}