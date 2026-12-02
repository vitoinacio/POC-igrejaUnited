"use client";

import { useState, type FormEvent } from "react";

function fieldError(input: HTMLInputElement) {
  if (input.validity.valueMissing)
    return input.type === "email"
      ? "Informe seu e-mail."
      : "Informe sua senha.";
  if (input.type === "email" && input.validity.typeMismatch)
    return "Informe um e-mail válido.";
  return "";
}

export function useAuthValidation() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (form: HTMLFormElement) => {
    const nextErrors: Record<string, string> = {};
    const inputs = Array.from(form.elements).filter(
      (element): element is HTMLInputElement =>
        element instanceof HTMLInputElement && element.required,
    );
    for (const input of inputs) {
      const error = fieldError(input);
      if (error) nextErrors[input.name] = error;
    }
    setErrors(nextErrors);
    inputs.find((input) => nextErrors[input.name])?.focus();
    return Object.keys(nextErrors).length === 0;
  };

  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const input = event.target;
    if (input instanceof HTMLInputElement)
      setErrors((current) => ({ ...current, [input.name]: "" }));
  };

  return { errors, validate, onInput };
}
