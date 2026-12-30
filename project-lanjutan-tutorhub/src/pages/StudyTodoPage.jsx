import StudyChecklistTodo from "@/components/StudyChecklistTodo";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function StudyTodoPage() {
  usePageTitle("To-Do Les");
  return (
    <section className="mx-auto max-w-4xl px-6 py-10">
      <StudyChecklistTodo />
    </section>
  );
}
