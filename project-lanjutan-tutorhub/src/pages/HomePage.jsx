import { Link } from "react-router-dom";

export default function HomePage({ totalTutors, savedCount }) {
  return (
    <div>
      <section className="text-center px-5 py-16 md:py-24 bg-blue-50">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          Belajar Lebih Terarah dengan Mentor Pilihan
        </h1>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Temukan mentor les privat untuk pemrograman, basis data, matematika, dan mata kuliah dasar dengan alur belajar yang mudah diikuti.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/mentor"
            className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors"
          >
            Cari Mentor ({totalTutors})
          </Link>
          <Link
            to="/todo-belajar"
            className="px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            Buka To-Do Les
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/tersimpan"
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300"
        >
          <h2 className="font-bold text-lg text-gray-900">Mentor Tersimpan</h2>
          <p className="text-sm text-gray-600 mt-1">
            Kamu punya {savedCount} mentor yang disimpan.
          </p>
        </Link>

        <Link
          to="/counter-sesi"
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300"
        >
          <h2 className="font-bold text-lg text-gray-900">Counter Sesi Les</h2>
          <p className="text-sm text-gray-600 mt-1">
            Pantau jumlah sesi les atau belajar mandiri.
          </p>
        </Link>

        <Link
          to="/tips-api"
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300"
        >
          <h2 className="font-bold text-lg text-gray-900">Artikel &amp; Tips API</h2>
          <p className="text-sm text-gray-600 mt-1">
            Lihat data referensi yang dimuat lewat useEffect.
          </p>
        </Link>
      </section>
    </div>
  );
}