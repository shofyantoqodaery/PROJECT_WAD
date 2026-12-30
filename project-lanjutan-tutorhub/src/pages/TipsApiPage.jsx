import ArticleList from "@/components/ArticleList";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function TipsApiPage() {
  usePageTitle("Tips Belajar");
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-bold md:text-3xl">Tips Belajar</h1>
      <p className="mt-1 mb-6 text-muted-foreground">
        Kebiasaan kecil yang membuat sesi les dan belajar mandiri lebih terasa hasilnya.
      </p>
      <ArticleList />
    </section>
  );
}
