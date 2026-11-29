import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { initialNotes } from "./data/notesData";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import NotesCatalogPage from "./pages/NotesCatalogPage";
import NoteDetailPage from "./pages/NoteDetailPage";
import BookmarksPage from "./pages/BookmarksPage";
import StudyPlannerPage from "./pages/StudyPlannerPage";
import FocusCounterPage from "./pages/FocusCounterPage";
import ReferencesPage from "./pages/ReferencesPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  const [notes, setNotes] = useState(initialNotes);

  const handleToggleBookmark = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, isBookmarked: !note.isBookmarked } : note
      )
    );
  };

  const bookmarkCount = notes.filter((note) => note.isBookmarked).length;

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Navbar bookmarkCount={bookmarkCount} />

        <main className="flex-grow">
          <Routes>
            {/* 1. Beranda */}
            <Route
              path="/"
              element={
                <HomePage
                  totalNotes={notes.length}
                  bookmarkCount={bookmarkCount}
                />
              }
            />

            {/* 2. Katalog Catatan */}
            <Route
              path="/catatan"
              element={
                <NotesCatalogPage
                  notes={notes}
                  onToggleBookmark={handleToggleBookmark}
                />
              }
            />

            {/* 3. Detail Catatan */}
            <Route
              path="/catatan/:id"
              element={
                <NoteDetailPage
                  notes={notes}
                  onToggleBookmark={handleToggleBookmark}
                />
              }
            />

            {/* 4. Catatan Favorit */}
            <Route
              path="/favorit"
              element={
                <BookmarksPage
                  notes={notes}
                  onToggleBookmark={handleToggleBookmark}
                />
              }
            />

            {/* 5. To-Do List Belajar (useState) */}
            <Route path="/planner" element={<StudyPlannerPage />} />

            {/* 6. Counter Sesi Belajar (useState) */}
            <Route path="/fokus" element={<FocusCounterPage />} />

            {/* 7. Referensi API Dummy (useEffect) */}
            <Route path="/referensi" element={<ReferencesPage />} />

            {/* 8. Tentang Aplikasi */}
            <Route path="/tentang" element={<AboutPage />} />

            {/* 9. Halaman 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}