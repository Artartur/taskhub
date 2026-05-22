"use client";

import { useActionState } from "react";
import Field from "../Field";
import SubmitButton from "../SubmitButton";
import { Tab } from "@/app/interfaces/tab";
import { registerSchema } from "@/app/schemas/auth.schema";
import { register } from "@/app/services/auth.service";
import { createFormAction } from "@/app/utils/createFormAction";

const registerAction = createFormAction(
  registerSchema,
  register,
  "Não foi possível criar a conta. Tente novamente.",
);

export default function RegisterForm({
  onTabChangeAction,
}: {
  onTabChangeAction: (tab: Tab) => void;
}) {
  const [state, formAction] = useActionState(registerAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Field
        label="Nome"
        name="name"
        type="text"
        placeholder="Como você se chama?"
      />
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

      <SubmitButton label="Criar conta" />

      <p className="text-center text-sm text-stone-500">
        Já tem conta?{" "}
        <button
          type="button"
          onClick={() => onTabChangeAction("login")}
          className="text-stone-900 font-medium hover:underline"
        >
          Entrar
        </button>
      </p>
    </form>
  );
}
