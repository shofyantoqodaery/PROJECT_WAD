import { useParams, Link } from "react-router-dom";

export default function NoteDetailPage({ notes, onToggleBookmark }) {
  const { id } = useParams();
  const note = notes.find((item) => item.id === Number(id));

  if (!note) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Catatan Tidak Ditemukan
        </h1>
        <Link
          to="/catatan"
          className="font-semibold text-blue-700 hover:underline"
        >
          ← Kembali ke Katalog
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-10 sm:py-12">
      <Link
        to="/catatan"
        className="text-sm font-semibold text-blue-700 hover:underline"
      >
        ← Kembali ke Katalog Catatan
      </Link>

      <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {note.course} · Semester {note.semester}
          </span>
          <button
            type="button"
            onClick={() => onToggleBookmark(note.id)}
            aria-label={`${note.isBookmarked ? "Hapus dari" : "Tambahkan ke"} favorit: ${note.title}`}
            className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100"
          >
            {note.isBookmarked ? "★ Hapus dari Favorit" : "☆ Simpan ke Favorit"}
          </button>
        </div>

        <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900">
          {note.title}
        </h1>
        <p className="whitespace-pre-line text-base leading-8 text-gray-700">
          {note.content}
        </p>
      </div>
    </article>
  );
}