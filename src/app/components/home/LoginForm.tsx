"use client";

import { useActionState } from "react";
import Field from "../Field";
import SubmitButton from "../SubmitButton";
import { Tab } from "@/app/interfaces/tab";
import { loginSchema } from "@/app/schemas/auth.schema";
import { login } from "@/app/services/auth.service";
import { createFormAction } from "@/app/utils/createFormAction";

const loginAction = createFormAction(
  loginSchema,
  login,
  "Email ou senha inválidos.",
);

export default function LoginForm({
  onTabChangeAction,
}: {
  onTabChangeAction: (tab: Tab) => void;
}) {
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

      <p className="text-center text-sm text-stone-500">
        Não tem conta?{" "}
        <button
          type="button"
          onClick={() => onTabChangeAction("register")}
          className="text-stone-900 font-medium hover:underline"
        >
          Cadastre-se
        </button>
      </p>
    </form>
  );
}
