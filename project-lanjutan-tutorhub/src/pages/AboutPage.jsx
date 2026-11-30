// src/pages/AboutPage.jsx
export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Tentang TutorHub
        </h1>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          TutorHub adalah prototipe platform pencarian guru les privat berbasis React, Tailwind CSS, dan React Router yang memudahkan siswa atau mahasiswa memilih mentor dan menyiapkan sesi belajar.
        </p>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          <li>Multi-halaman SPA menggunakan React Router DOM</li>
          <li>Komponen Counter dan To-Do List dengan useState</li>
          <li>Komponen pengambilan data dummy dengan useEffect</li>
        </ul>
      </div>
    </section>
  );
}