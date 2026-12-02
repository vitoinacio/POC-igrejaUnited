import Link from "next/link";
import { ArrowRight, MailCheck } from "lucide-react";
import { AuthFormHeading } from "@/components/auth/AuthFormHeading";
import { authButtonClass, authLinkClass } from "@/components/auth/auth-styles";
import { Button } from "@/components/ui/button";

export function RecoverySuccess({ onReset }: { onReset: () => void }) {
  return (
    <div role="status">
      <AuthFormHeading
        icon={MailCheck}
        title="Confira seu e-mail."
        description="Se houver uma conta vinculada ao e-mail informado, você receberá um link para redefinir sua senha."
      />
      <p className="mb-7 text-center text-sm leading-6 text-editorial-muted">
        Verifique também sua caixa de spam.
      </p>
      <Button asChild className={authButtonClass}>
        <Link href="/login">
          Voltar para o login <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
      <div className="mt-6 text-center">
        <button type="button" onClick={onReset} className={authLinkClass}>
          Informar outro e-mail
        </button>
      </div>
    </div>
  );
}
