import { ErrorMessage, LoadingMessage } from "./StatusMessage";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useFetch } from "@/hooks/useFetch";

export default function ArticleList() {
  const { data: articles, error, isLoading, reload } = useFetch("/articles");

  if (isLoading) return <LoadingMessage>Memuat tips belajar...</LoadingMessage>;
  if (error) return <ErrorMessage message={error.message} onRetry={reload} />;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((item) => (
        <Card key={item.id}>
          <CardContent>
            <Badge variant="accent">{item.category}</Badge>
            <h2 className="mt-3 mb-2 text-base font-bold">{item.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
