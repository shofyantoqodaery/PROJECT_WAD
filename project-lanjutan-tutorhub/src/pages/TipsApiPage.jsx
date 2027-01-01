import ArticleList from "@/components/ArticleList";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function TipsApiPage() {
  usePageTitle("Tips Belajar");
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-4xl font-bold md:text-5xl">Tips belajar</h1>
      <p className="mt-2 mb-8 max-w-[60ch] text-lg text-muted-foreground">
        Kebiasaan kecil yang membuat sesi les dan belajar mandiri lebih terasa hasilnya.
      </p>
      <ArticleList />
    </section>
  );
}
