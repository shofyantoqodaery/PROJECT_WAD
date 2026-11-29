import { Link } from "react-router-dom";

export default function BookmarksPage({ notes, onToggleBookmark }) {
  const savedNotes = notes.filter((note) => note.isBookmarked);

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
        Pustaka pribadi
      </p>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Catatan Favorit</h1>
      <p className="mb-8 text-gray-600">
        {savedNotes.length} catatan tersimpan untuk dibaca kembali.
      </p>

      {savedNotes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">
            Belum ada catatan favorit
          </h2>
          <p className="mb-5 text-sm text-gray-600">
            Simpan catatan dari katalog agar mudah ditemukan di sini.
          </p>
          <Link
            to="/catatan"
            className="inline-flex rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Cari Catatan
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {savedNotes.map((note) => (
            <article
              key={note.id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {note.course} · Sem {note.semester}
              </span>
              <h2 className="mb-2 mt-4 text-lg font-bold text-gray-900">{note.title}</h2>
              <p className="mb-5 text-sm leading-6 text-gray-600">{note.summary}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/catatan/${note.id}`}
                  className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Buka Detail
                </Link>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(note.id)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Hapus dari Favorit
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}