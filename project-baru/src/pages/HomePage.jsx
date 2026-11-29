import { Link } from "react-router-dom";

export default function HomePage({ totalNotes, bookmarkCount }) {
  return (
    <div className="pb-12">
      <section className="border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-5 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
            Belajar lebih teratur
          </p>
          <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl">
            Catatan kuliah dan alat bantu belajar dalam satu tempat
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Simpan ringkasan materi, susun target belajar, catat sesi fokus, dan
            temukan referensi tambahan dengan mudah.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/catatan"
              className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800"
          >
              Jelajahi {totalNotes} Catatan
          </Link>
          <Link
            to="/planner"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-50"
          >
              Susun Target Belajar
          </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-6 py-12 md:grid-cols-3">
        <Link
          to="/favorit"
          className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
        >
          <p className="mb-3 text-sm font-semibold text-blue-700">Pustaka pribadi</p>
          <h2 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-700">
            Catatan Favorit
          </h2>
          <p className="text-sm leading-6 text-gray-600">
            {bookmarkCount} catatan tersimpan untuk dibaca kembali.
          </p>
        </Link>
        <Link
          to="/fokus"
          className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
        >
          <p className="mb-3 text-sm font-semibold text-blue-700">Jaga konsistensi</p>
          <h2 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-700">
            Sesi Fokus
          </h2>
          <p className="text-sm leading-6 text-gray-600">
            Pantau blok belajar harian dan progres targetmu.
          </p>
        </Link>
        <Link
          to="/referensi"
          className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
        >
          <p className="mb-3 text-sm font-semibold text-blue-700">Eksplorasi</p>
          <h2 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-700">
            Referensi Bacaan
          </h2>
          <p className="text-sm leading-6 text-gray-600">
            Temukan bacaan tambahan melalui koleksi referensi.
          </p>
        </Link>
      </section>
    </div>
  );
}