import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "@/context/AuthProvider";
import { useAuth } from "@/hooks/useAuth";
import { useSavedMentors } from "@/hooks/useSavedMentors";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoginPromptDialog from "@/components/LoginPromptDialog";
import ProtectedRoute from "@/components/ProtectedRoute";
import ScrollToTop from "@/components/ScrollToTop";
import HomePage from "@/pages/HomePage";
import MentorsCatalogPage from "@/pages/MentorsCatalogPage";
import MentorDetailPage from "@/pages/MentorDetailPage";
import SavedMentorsPage from "@/pages/SavedMentorsPage";
import StudyTodoPage from "@/pages/StudyTodoPage";
import SessionCounterPage from "@/pages/SessionCounterPage";
import TipsApiPage from "@/pages/TipsApiPage";
import AboutPage from "@/pages/AboutPage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import BookingsPage from "@/pages/BookingsPage";
import DashboardPage from "@/pages/DashboardPage";
import ProfilePage from "@/pages/ProfilePage";
import NotFoundPage from "@/pages/NotFoundPage";

function AppLayout() {
  const { user } = useAuth();
  const saved = useSavedMentors();
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [promptAction, setPromptAction] = useState("");

  // Mengembalikan true kalau sudah login. Kalau belum, menampilkan ajakan masuk.
  const requireLogin = (action) => {
    if (user) return true;
    setPromptAction(action);
    setIsPromptOpen(true);
    return false;
  };

  const handleToggleSave = (mentor) => {
    if (requireLogin("menyimpan mentor")) saved.toggle(mentor);
  };

  const saveProps = { isSaved: saved.isSaved, onToggleSave: handleToggleSave };
  const savedCount = saved.savedMentors.length;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar savedCount={savedCount} />

      <main className="flex-grow">
        {saved.actionError && (
          <p role="alert" className="bg-red-50 px-6 py-3 text-center text-sm text-red-800">
            {saved.actionError}
          </p>
        )}
        <Routes>
          <Route path="/" element={<HomePage {...saveProps} />} />
          <Route path="/mentor" element={<MentorsCatalogPage {...saveProps} />} />
          <Route path="/mentor/:id" element={<MentorDetailPage {...saveProps} requireLogin={requireLogin} />} />
          <Route path="/counter-sesi" element={<SessionCounterPage />} />
          <Route path="/tips-api" element={<TipsApiPage />} />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Wajib login */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage saved={saved} />} />
            <Route path="/profile" element={<ProfilePage savedCount={savedCount} />} />
            <Route path="/tersimpan" element={<SavedMentorsPage saved={saved} />} />
            <Route path="/booking" element={<BookingsPage />} />
            <Route path="/todo-belajar" element={<StudyTodoPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <LoginPromptDialog action={promptAction} open={isPromptOpen} onOpenChange={setIsPromptOpen} />
    </div>
  );
}

export default function App() {
  return (
    // useTransitions={false}: kolom pencarian membaca nilainya dari URL,
    // jadi URL harus langsung berubah setiap kali pengguna mengetik.
    <BrowserRouter useTransitions={false}>
      <ScrollToTop />
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
