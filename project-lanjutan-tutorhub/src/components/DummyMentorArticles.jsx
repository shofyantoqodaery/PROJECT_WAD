import { useState, useEffect } from "react";

export default function DummyMentorArticles() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadArticles() {
      try {
        setIsLoading(true);
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=6"
        );
        if (!res.ok) {
          throw new Error("Gagal memuat data artikel referensi");
        }
        const json = await res.json();
        if (isMounted) {
          setArticles(json);
          setErrorMsg("");
        }
      } catch (err) {
        if (isMounted) {
          setErrorMsg(err.message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadArticles();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center text-sm text-gray-500">
        Mengambil data artikel referensi dari API dummy...
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="bg-red-50 p-6 rounded-2xl border border-red-200 text-center text-sm text-red-700">
        {errorMsg}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <span className="text-xs font-semibold px-3 py-1 bg-purple-50 text-purple-700 rounded-full">
          Komponen Fetch Data Dummy (useEffect)
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">
          Artikel &amp; Panduan Belajar (API Dummy)
        </h1>
        <p className="text-sm text-gray-600">
          Daftar data contoh yang dimuat otomatis menggunakan useEffect saat halaman dibuka.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((item) => (
          <article
            key={item.id}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
          >
            <span className="text-xs font-semibold text-purple-700">
              Artikel #{item.id}
            </span>
            <h2 className="text-base font-bold text-gray-900 mt-1 mb-2 capitalize">
              {item.title}
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}