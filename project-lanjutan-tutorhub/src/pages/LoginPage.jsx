import AuthForm from "@/components/AuthForm";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function LoginPage() {
  usePageTitle("Masuk");
  return <AuthForm mode="login" />;
}
