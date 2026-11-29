import { useState } from "react";
import { Link } from "react-router-dom";

export default function NotesCatalogPage({ notes, onToggleBookmark }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("ALL");

  const courses = [...new Set(notes.map((note) => note.course))];

  const filteredNotes = notes.filter((note) => {
    const matchText =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCourse = selectedCourse === "ALL" || note.course === selectedCourse;
    return matchText && matchCourse;
  });

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
          Pustaka belajar
        </p>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Katalog Catatan</h1>
        <p className="text-gray-600">
          Cari ringkasan materi berdasarkan judul atau mata kuliah.
        </p>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,auto)]">
        <label className="sr-only" htmlFor="note-search">Cari catatan</label>
        <input
          id="note-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Cari judul atau ringkasan..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <label className="sr-only" htmlFor="course-filter">Filter mata kuliah</label>
        <select
          id="course-filter"
          value={selectedCourse}
          onChange={(event) => setSelectedCourse(event.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="ALL">Semua Mata Kuliah</option>
          {courses.map((course) => <option key={course} value={course}>{course}</option>)}
        </select>
      </div>

      <p className="mb-4 text-sm text-gray-500" aria-live="polite">
        {filteredNotes.length} catatan ditemukan
      </p>

      {filteredNotes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">Catatan tidak ditemukan</h2>
          <p className="text-sm text-gray-600">Coba kata kunci atau mata kuliah yang berbeda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note) => (
            <article
              key={note.id}
              className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {note.course} · Sem {note.semester}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(note.id)}
                    aria-label={`${note.isBookmarked ? "Hapus dari" : "Tambahkan ke"} favorit: ${note.title}`}
                    className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-amber-700 transition hover:bg-amber-50"
                  >
                    {note.isBookmarked ? "★ Tersimpan" : "☆ Simpan"}
                  </button>
                </div>
                <h2 className="mb-2 text-lg font-bold text-gray-900">{note.title}</h2>
                <p className="mb-5 text-sm leading-6 text-gray-600">{note.summary}</p>
              </div>

              <Link
                to={`/catatan/${note.id}`}
                className="rounded-lg bg-blue-700 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Baca Selengkapnya
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}