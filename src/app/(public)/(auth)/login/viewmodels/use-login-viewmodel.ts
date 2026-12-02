"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { useAuthValidation } from "@/components/auth/use-auth-validation";

export function useLoginViewModel() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const validation = useAuthValidation();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending || !validation.validate(event.currentTarget)) return;
    setError("");
    startTransition(() => {
      try {
        // Preserve the existing demonstration flow until authentication is integrated.
        router.push("/dashboard");
      } catch {
        setError("Não foi possível entrar. Tente novamente.");
      }
    });
  };

  return { ...validation, onSubmit, pending, error };
}
