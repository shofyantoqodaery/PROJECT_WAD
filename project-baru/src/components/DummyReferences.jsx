import { useState, useEffect } from "react";

export default function DummyReferences() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchDummyPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=6",
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`Permintaan referensi gagal (${response.status}).`);
        }
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat mengambil referensi."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDummyPosts();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white py-12 text-center font-medium text-gray-600" role="status">
        Memuat referensi bacaan dari API...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center text-red-700" role="alert">
        <h2 className="mb-2 text-lg font-bold">Referensi tidak dapat dimuat</h2>
        <p className="text-sm">{error}</p>
        <p className="mt-2 text-sm">Periksa koneksi internet, lalu muat ulang halaman.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-7">
        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
          Komponen Fetch API (useEffect)
        </span>
        <h2 className="mb-2 mt-4 text-2xl font-bold text-gray-900">Referensi Bacaan</h2>
        <p className="text-sm leading-6 text-gray-600">
          Data diambil otomatis saat halaman dimuat dari JSONPlaceholder API.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div>
              <span className="text-xs font-semibold text-purple-700">
                Referensi #{post.id}
              </span>
              <h3 className="mb-2 mt-2 text-base font-bold capitalize text-gray-900">
                {post.title}
              </h3>
              <p className="line-clamp-3 text-sm leading-6 text-gray-600">{post.body}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}