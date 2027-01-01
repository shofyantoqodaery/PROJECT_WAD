import { ErrorMessage, LoadingMessage } from "./StatusMessage";
import { useFetch } from "@/hooks/useFetch";

export default function ArticleList() {
  const { data: articles, error, isLoading, reload } = useFetch("/articles");

  if (isLoading) return <LoadingMessage>Memuat tips belajar...</LoadingMessage>;
  if (error) return <ErrorMessage message={error.message} onRetry={reload} />;

  return (
    <div className="divide-y border-y">
      {articles.map((item) => (
        <article key={item.id} className="grid gap-2 py-7 md:grid-cols-[2fr_3fr] md:gap-12">
          <div>
            <h2 className="text-2xl leading-tight font-semibold">{item.title}</h2>
            <p className="mt-1 text-muted-foreground">{item.category}</p>
          </div>
          <p className="max-w-[65ch] text-lg leading-relaxed">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
