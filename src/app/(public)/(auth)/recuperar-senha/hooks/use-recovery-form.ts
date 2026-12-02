"use client";

import { useState, type FormEvent } from "react";
import { useAuthValidation } from "@/shared/auth";

type RecoveryStatus = "idle" | "unavailable";

export function useRecoveryForm() {
  const [status, setStatus] = useState<RecoveryStatus>("idle");
  const validation = useAuthValidation();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validation.validate(event.currentTarget)) return;
    // No recovery endpoint exists. Do not imply that an e-mail was sent.
    setStatus("unavailable");
  };

  return { ...validation, status, onSubmit };
}
