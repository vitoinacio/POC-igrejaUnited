"use client";

import Link from "next/link";
import { ArrowRight, KeyRound, LoaderCircle, Mail } from "lucide-react";
import { AuthField, authButtonClass, authLinkClass } from "@/shared/auth";

import { Button } from "@/components/ui/button";
import { useLoginForm } from "../hooks/use-login-form";
import { PasswordField } from "./PasswordField";

export function LoginForm() {
  const { errors, error, pending, onSubmit, onInput } = useLoginForm();
  return (
    <>
      <form
        method="post"
        noValidate
        onSubmit={onSubmit}
        onInput={onInput}
        aria-label="Entrar no United Team"
        aria-busy={pending}
      >
        <div className="space-y-5 min-[68.75rem]:space-y-6">
          <AuthField
            id="login-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="username"
            required
            label="E-mail"
            placeholder="Seu e-mail"
            icon={Mail}
            error={errors.email}
          />
          <PasswordField error={errors.password} />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-0 text-sm min-[68.75rem]:mt-4">
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              name="remember"
              className="size-[17px] shrink-0 cursor-pointer rounded border-editorial-deep/40 accent-editorial-deep outline-none focus-visible:ring-2 focus-visible:ring-editorial-deep focus-visible:ring-offset-4 focus-visible:ring-offset-editorial-paper"
            />
            Lembrar-me
          </label>
          <Link href="/recuperar-senha" className={authLinkClass}>
            Esqueci minha senha
          </Link>
        </div>
        {error && (
          <p
            role="alert"
            className="mt-3 text-[13px] leading-5 text-editorial-error"
          >
            {error}
          </p>
        )}
        <Button
          type="submit"
          disabled={pending}
          className={`${authButtonClass} mt-5 min-[68.75rem]:mt-6`}
        >
          {pending ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="animate-spin motion-reduce:animate-none"
              />{" "}
              Entrando...
            </>
          ) : (
            <>
              Entrar{" "}
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />
            </>
          )}
        </Button>
        <span role="status" className="sr-only">
          {pending ? "Entrando no United Team..." : ""}
        </span>
      </form>
      <div className="mt-8 flex items-center gap-4 text-[11px] font-medium tracking-[0.2em] text-editorial-muted min-[68.75rem]:mt-8">
        <span aria-hidden="true" className="h-px flex-1 bg-editorial-deep/20" />
        RECUPERAR SENHA
        <span aria-hidden="true" className="h-px flex-1 bg-editorial-deep/20" />
      </div>
      <div className="mt-3 text-center">
        <Link href="/recuperar-senha" className={authLinkClass}>
          <KeyRound aria-hidden="true" className="size-[18px] shrink-0" />{" "}
          <span>Solicitar link de recuperação</span>{" "}
          <ArrowRight aria-hidden="true" className="size-[18px] shrink-0" />
        </Link>
      </div>
    </>
  );
}
