export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
          Tentang aplikasi
        </p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900">CampusNotes</h1>
        <p className="mb-6 leading-7 text-gray-700">
          CampusNotes membantu mahasiswa mengelola catatan kuliah, menyusun
          target belajar, mencatat sesi fokus, dan menemukan referensi bacaan.
        </p>
        <h2 className="mb-3 text-lg font-bold text-gray-900">
          Teknologi yang digunakan
        </h2>
        <ul className="list-inside list-disc space-y-2 text-sm leading-6 text-gray-700 marker:text-blue-600">
          <li>React untuk membangun antarmuka interaktif.</li>
          <li>React Router untuk navigasi ant halaman.</li>
          <li>React Hooks untuk state dan pengambilan data.</li>
          <li>Tailwind CSS untuk tata letak responsif.</li>
        </ul>
      </div>
    </section>
  );
}