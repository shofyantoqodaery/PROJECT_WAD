// src/pages/NotFoundPage.jsx
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="max-w-xl mx-auto px-6 py-20 text-center">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">404</h1>
        <p className="text-sm text-gray-600 mb-6">
          Halaman yang kamu cari tidak ditemukan.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 bg-blue-700 text-white text-sm font-semibold rounded-lg"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}