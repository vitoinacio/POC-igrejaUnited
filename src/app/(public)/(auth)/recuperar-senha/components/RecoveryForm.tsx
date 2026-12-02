"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { AuthField } from "@/components/auth/AuthField";
import { authButtonClass, authLinkClass } from "@/components/auth/auth-styles";
import { Button } from "@/components/ui/button";
import { useRecoveryViewModel } from "../viewmodels/use-recovery-viewmodel";
import { RecoverySuccess } from "./RecoverySuccess";

export function RecoveryForm({ heading }: { heading: ReactNode }) {
  const { errors, status, onSubmit, onInput, reset } = useRecoveryViewModel();
  if (status === "sent") return <RecoverySuccess onReset={reset} />;

  return (
    <>
      {heading}
      <form
        method="post"
        noValidate
        onSubmit={onSubmit}
        onInput={onInput}
        aria-label="Recuperar acesso ao United Team"
      >
        <AuthField
          id="recovery-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          label="E-mail"
          placeholder="Seu e-mail"
          icon={Mail}
          error={errors.email}
        />
        {status === "unavailable" && (
          <p role="alert" className="mt-4 text-[13px] leading-[1.5] text-editorial-error">
            A recuperação de senha ainda não está disponível. Entre em contato com a equipe da sua unidade
            para recuperar seu acesso. Nenhum e-mail foi enviado.
          </p>
        )}
        <Button type="submit" className={`${authButtonClass} mt-6 min-[68.75rem]:mt-7`}>
          Enviar link de recuperação{" "}
          <ArrowRight
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-[3px]"
          />
        </Button>
      </form>
      <div className="mt-6 text-center min-[68.75rem]:mt-7">
        <Link href="/login" className={authLinkClass}>
          <ArrowLeft aria-hidden="true" className="size-5" /> Voltar para o login
        </Link>
      </div>
    </>
  );
}
