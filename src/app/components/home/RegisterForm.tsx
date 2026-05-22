"use client";

import { useActionState, useEffect, useState } from "react";
import Field from "../Field";
import SubmitButton from "../SubmitButton";
import Toast from "../Toast";
import { Tab } from "@/app/interfaces/tab";
import { ToastState } from "@/app/interfaces/Toast";
import { registerSchema } from "@/app/schemas/auth.schema";
import { register } from "@/app/services/auth.service";
import { createFormAction } from "@/app/utils/createFormAction";

const registerAction = createFormAction(
  registerSchema,
  register,
  "We were unable to create the account. Please try again.",
);

export default function RegisterForm({
  onTabChangeAction,
}: {
  onTabChangeAction: (tab: Tab) => void;
}) {
  const [state, formAction] = useActionState(registerAction, null);
  const [dismissedFor, setDismissedFor] = useState<typeof state>(null);

  const toast: ToastState | null =
    state && state !== dismissedFor
      ? "error" in state
        ? { message: state.error, type: "error" }
        : { message: "Account created successfully!", type: "success" }
      : null;

  useEffect(() => {
    if (state && "success" in state) {
      const timer = setTimeout(() => onTabChangeAction("login"), 3000);
      return () => clearTimeout(timer);
    }
  }, [state, onTabChangeAction]);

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

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDismissAction={() => setDismissedFor(state)}
        />
      )}
    </form>
  );
}
