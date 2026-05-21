"use client";

import { useActionState } from "react";
import Field from "../Field";
import SubmitButton from "../SubmitButton";
import { loginSchema } from "@/app/schemas/auth.schema";
import { login } from "@/app/services/auth.service";
import { createFormAction } from "@/app/utils/createFormAction";

const loginAction = createFormAction(
  loginSchema,
  login,
  "Email ou senha inválidos.",
);

export default function LoginForm() {
  const [state, formAction] = useActionState(loginAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Field
        label="Email"
        name="email"
        type="email"
        placeholder="seu@email.com"
      />
      <Field
        label="Senha"
        name="password"
        type="password"
        placeholder="••••••••"
      />

      {state?.error && (
        <p className="text-sm text-red-500 -mt-1">{state.error}</p>
      )}

      <SubmitButton label="Entrar" />
    </form>
  );
}
