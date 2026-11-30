import { useState } from "react";
import { Link } from "react-router-dom";

const formatRupiah = (num) => "Rp " + num.toLocaleString("id-ID");

export default function MentorsCatalogPage({ tutors, onToggleSave }) {
  const [keyword, setKeyword] = useState("");
  const [maxPrice, setMaxPrice] = useState("ALL");

  const filtered = tutors.filter((t) => {
    const matchKeyword =
      t.name.toLowerCase().includes(keyword.toLowerCase()) ||
      t.subject.toLowerCase().includes(keyword.toLowerCase());
    const matchPrice =
      maxPrice === "ALL" || t.ratePerHour <= Number(maxPrice);
    return matchKeyword && matchPrice;
  });

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        Katalog Mentor Les Privat
      </h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Cari nama mentor atau mata pelajaran..."
          className="flex-grow px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="ALL">Semua Tarif / Jam</option>
          <option value="70000">Maksimal Rp 70.000 / jam</option>
          <option value="75000">Maksimal Rp 75.000 / jam</option>
          <option value="80000">Maksimal Rp 80.000 / jam</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border border-gray-200 text-center text-sm text-gray-500">
          Mentor tidak ditemukan sesuai filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tutor) => (
            <article
              key={tutor.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded">
                    Rating ★ {tutor.rating}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleSave(tutor.id)}
                    className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded border border-amber-200 cursor-pointer"
                  >
                    {tutor.isSaved ? "★ Tersimpan" : "☆ Simpan"}
                  </button>
                </div>

                <h2 className="text-lg font-bold text-gray-900">{tutor.name}</h2>
                <p className="text-xs font-semibold text-blue-700 mb-2">
                  {tutor.subject} • {tutor.level}
                </p>
                <p className="text-sm text-gray-600 mb-4">{tutor.shortDesc}</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-gray-900">
                  {formatRupiah(tutor.ratePerHour)}/jam
                </span>
                <Link
                  to={`/mentor/${tutor.id}`}
                  className="px-4 py-2 bg-blue-700 text-white text-xs font-semibold rounded-lg hover:bg-blue-800"
                >
                  Lihat Profil
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}