"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Tab } from "@/app/interfaces/tab";
import { ToastState } from "@/app/interfaces/Toast";
import { loginSchema } from "@/app/schemas/auth.schema";
import { login } from "@/app/services/auth.service";
import { createFormAction } from "@/app/utils/createFormAction";
import Field from "../Field";
import SubmitButton from "../SubmitButton";
import Toast from "../Toast";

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
  const router = useRouter();
  const [state, formAction] = useActionState(loginAction, null);
  const [dismissedFor, setDismissedFor] = useState<typeof state>(null);

  const toast: ToastState | null =
    state && "error" in state && state !== dismissedFor
      ? { message: state.error, type: "error" }
      : null;

  useEffect(() => {
    if (state && "success" in state) router.push("/tasks");
  }, [state, router]);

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
