"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-stone-900 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-stone-800 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all mt-1"
    >
      {pending ? "Carregando..." : label}
    </button>
  );
}
