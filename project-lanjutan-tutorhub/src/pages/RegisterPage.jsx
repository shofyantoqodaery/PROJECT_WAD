import AuthForm from "@/components/AuthForm";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function RegisterPage() {
  usePageTitle("Daftar");
  return <AuthForm mode="register" />;
}
