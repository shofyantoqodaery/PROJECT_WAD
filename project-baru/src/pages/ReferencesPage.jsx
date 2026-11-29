import DummyReferences from "../components/DummyReferences";

export default function ReferencesPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
        Bacaan tambahan
      </p>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Referensi</h1>
      <p className="mb-8 text-gray-600">
        Kumpulan bacaan tambahan yang dimuat dari layanan eksternal.
      </p>
      <DummyReferences />
    </section>
  );
}