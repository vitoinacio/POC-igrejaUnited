"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { AuthField } from "@/components/auth/AuthField";

export function PasswordField({ error }: { error?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <AuthField
      id="login-password"
      name="password"
      label="Senha"
      placeholder="Sua senha"
      icon={Lock}
      type={visible ? "text" : "password"}
      autoComplete="current-password"
      required
      error={error}
      action={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={visible}
          aria-controls="login-password"
          className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-full outline-none transition-colors duration-150 hover:bg-editorial-deep/5 focus-visible:ring-2 focus-visible:ring-editorial-deep"
        >
          {visible ? (
            <EyeOff aria-hidden="true" strokeWidth={1.6} className="size-5" />
          ) : (
            <Eye aria-hidden="true" strokeWidth={1.6} className="size-5" />
          )}
        </button>
      }
    />
  );
}
