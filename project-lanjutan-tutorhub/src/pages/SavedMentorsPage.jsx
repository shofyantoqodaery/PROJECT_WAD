import { Link } from "react-router-dom";

const formatRupiah = (num) => "Rp " + num.toLocaleString("id-ID");

export default function SavedMentorsPage({ tutors, onToggleSave }) {
  const savedList = tutors.filter((t) => t.isSaved);

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Mentor Tersimpan ({savedList.length})
      </h1>

      {savedList.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border border-gray-200 text-center">
          <p className="text-sm text-gray-600 mb-4">
            Belum ada mentor yang disimpan ke daftar favorit.
          </p>
          <Link
            to="/mentor"
            className="inline-block px-5 py-2.5 bg-blue-700 text-white text-sm font-semibold rounded-lg"
          >
            Jelajahi Mentor
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedList.map((tutor) => (
            <div
              key={tutor.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
            >
              <h2 className="text-lg font-bold text-gray-900">{tutor.name}</h2>
              <p className="text-xs font-semibold text-blue-700 mb-2">
                {tutor.subject} • {formatRupiah(tutor.ratePerHour)}/jam
              </p>
              <p className="text-sm text-gray-600 mb-4">{tutor.shortDesc}</p>
              <div className="flex gap-3">
                <Link
                  to={`/mentor/${tutor.id}`}
                  className="px-4 py-1.5 bg-blue-700 text-white text-xs font-semibold rounded-lg"
                >
                  Detail
                </Link>
                <button
                  type="button"
                  onClick={() => onToggleSave(tutor.id)}
                  className="px-4 py-1.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Hapus Simpan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}