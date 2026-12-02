"use client";

import { useState, type FormEvent } from "react";
import { useAuthValidation } from "@/components/auth/use-auth-validation";

// Only a successful response from a future recovery service may set "sent".
type RecoveryStatus = "idle" | "unavailable" | "sent";

export function useRecoveryViewModel() {
  const [status, setStatus] = useState<RecoveryStatus>("idle");
  const validation = useAuthValidation();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validation.validate(event.currentTarget)) return;
    // No recovery endpoint exists. Do not imply that an e-mail was sent.
    setStatus("unavailable");
  };

  return { ...validation, status, onSubmit, reset: () => setStatus("idle") };
}
