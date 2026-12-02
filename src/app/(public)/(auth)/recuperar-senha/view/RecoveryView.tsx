import { LockKeyhole } from "lucide-react";
import { AuthFormHeading } from "@/shared/auth";
import { RecoveryForm } from "../components/RecoveryForm";

export function RecoveryView() {
  return (
    <section
      id="united-team-form"
      aria-labelledby="auth-title"
      tabIndex={-1}
      className="outline-none"
    >
      <RecoveryForm
        heading={
          <AuthFormHeading
            icon={LockKeyhole}
            title="Recuperar senha"
            description="Enviaremos um link para redefinir sua senha."
          />
        }
      />
    </section>
  );
}
