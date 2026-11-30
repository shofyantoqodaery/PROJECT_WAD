import { useParams, Link } from "react-router-dom";

const formatRupiah = (num) => "Rp " + num.toLocaleString("id-ID");

export default function MentorDetailPage({ tutors, onToggleSave }) {
  const { id } = useParams();
  const tutor = tutors.find((item) => item.id === Number(id));

  if (!tutor) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="bg-white p-8 rounded-2xl border border-gray-100">
          <h1 className="text-xl font-bold text-gray-900 mb-3">
            Data Mentor Tidak Ditemukan
          </h1>
          <Link to="/mentor" className="text-blue-700 font-semibold hover:underline">
            ← Kembali ke Katalog Mentor
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <Link
        to="/mentor"
        className="inline-block text-sm font-semibold text-blue-700 hover:underline mb-6"
      >
        ← Kembali ke Katalog Mentor
      </Link>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center gap-3 mb-3">
          <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-700 rounded">
            {tutor.level} • Rating ★ {tutor.rating}
          </span>
          <button
            type="button"
            onClick={() => onToggleSave(tutor.id)}
            className="text-xs font-semibold px-3 py-1 rounded border border-amber-200 bg-amber-50 text-amber-800 cursor-pointer"
          >
            {tutor.isSaved ? "★ Tersimpan" : "☆ Simpan Mentor"}
          </button>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
          {tutor.name}
        </h1>
        <p className="text-sm font-semibold text-blue-700 mb-4">
          {tutor.subject}
        </p>
        <p className="text-xl font-extrabold text-gray-900 mb-6">
          {formatRupiah(tutor.ratePerHour)} / jam
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          {tutor.detailDesc}
        </p>
      </div>
    </section>
  );
}