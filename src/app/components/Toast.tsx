"use client";

import { useEffect } from "react";

type ToastType = "success" | "error";

export default function Toast({
  duration = 3000,
  message,
  type,
  onDismissAction,
}: {
  duration?: number;
  message: string;
  type: ToastType;
  onDismissAction: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onDismissAction, duration);
    return () => clearTimeout(timer);
  }, [duration, onDismissAction]);

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-sm px-4 py-3 rounded-2xl text-sm font-medium shadow-lg z-50 ${
        type === "success" ? "bg-green-600 text-white" : "bg-red-500 text-white"
      }`}
      aria-live={type === "error" ? "assertive" : "polite"}
      role="alert"
    >
      {message}
    </div>
  );
}
