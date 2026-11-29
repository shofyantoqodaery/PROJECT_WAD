import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl px-6 py-20 text-center">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-semibold text-blue-700">Error 404</p>
        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mb-6 text-sm leading-6 text-gray-600">
          Alamat tautan yang kamu buka tidak tersedia di CampusNotes.
        </p>
        <Link
          to="/"
          className="inline-flex rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}