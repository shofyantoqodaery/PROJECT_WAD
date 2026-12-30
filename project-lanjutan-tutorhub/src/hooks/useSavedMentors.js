import { useRef, useState } from "react";
import { useAuth } from "./useAuth";
import { useFetch } from "./useFetch";

// Daftar mentor tersimpan milik pengguna yang sedang login.
export function useSavedMentors() {
  const { user, request } = useAuth();
  const { data, error, isLoading, reload, mutate } = useFetch(user ? "/saved" : null);
  const [actionError, setActionError] = useState("");
  const pendingIds = useRef(new Set());

  const savedMentors = data ?? [];
  const isSaved = (id) => savedMentors.some((mentor) => mentor.id === id);

  const toggle = async (mentor) => {
    // Klik ganda diabaikan sampai permintaan sebelumnya selesai.
    if (data === null || pendingIds.current.has(mentor.id)) return;
    pendingIds.current.add(mentor.id);
    setActionError("");

    const wasSaved = isSaved(mentor.id);
    try {
      if (wasSaved) {
        await request(`/saved/${mentor.id}`, { method: "DELETE" });
        mutate((list) => list.filter((item) => item.id !== mentor.id));
      } else {
        await request("/saved", { method: "POST", body: { mentorId: mentor.id } });
        mutate((list) => [mentor, ...list]);
      }
    } catch (err) {
      setActionError(err.message);
    } finally {
      pendingIds.current.delete(mentor.id);
    }
  };

  return { savedMentors, isSaved, toggle, isLoading, error, reload, actionError };
}
