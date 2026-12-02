import { UsersRound } from "lucide-react";
import { AuthFormHeading } from "@/shared/auth";
import { LoginForm } from "../components/LoginForm";

export function LoginView() {
  return (
    <section
      id="united-team-form"
      aria-labelledby="auth-title"
      tabIndex={-1}
      className="outline-none"
    >
      <AuthFormHeading
        icon={UsersRound}
        title="Acesse o United Team"
        description="Área de líderes, pastores, apóstolos e voluntários."
      />
      <LoginForm />
    </section>
  );
}
