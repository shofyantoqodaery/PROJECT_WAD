import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { initialTutors } from "./data/tutorsData";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import MentorsCatalogPage from "./pages/MentorsCatalogPage";
import MentorDetailPage from "./pages/MentorDetailPage";
import SavedMentorsPage from "./pages/SavedMentorsPage";
import StudyTodoPage from "./pages/StudyTodoPage";
import SessionCounterPage from "./pages/SessionCounterPage";
import TipsApiPage from "./pages/TipsApiPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  const [tutors, setTutors] = useState(initialTutors);

  const handleToggleSave = (id) => {
    setTutors((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isSaved: !item.isSaved } : item
      )
    );
  };

  const savedCount = tutors.filter((item) => item.isSaved).length;

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Navbar savedCount={savedCount} />

        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  totalTutors={tutors.length}
                  savedCount={savedCount}
                />
              }
            />
            <Route
              path="/mentor"
              element={
                <MentorsCatalogPage
                  tutors={tutors}
                  onToggleSave={handleToggleSave}
                />
              }
            />
            <Route
              path="/mentor/:id"
              element={
                <MentorDetailPage
                  tutors={tutors}
                  onToggleSave={handleToggleSave}
                />
              }
            />
            <Route
              path="/tersimpan"
              element={
                <SavedMentorsPage
                  tutors={tutors}
                  onToggleSave={handleToggleSave}
                />
              }
            />
            <Route path="/todo-belajar" element={<StudyTodoPage />} />
            <Route path="/counter-sesi" element={<SessionCounterPage />} />
            <Route path="/tips-api" element={<TipsApiPage />} />
            <Route path="/tentang" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}