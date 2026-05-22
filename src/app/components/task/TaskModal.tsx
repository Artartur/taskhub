"use client";

import { useActionState, useEffect, useState } from "react";
import Field from "../Field";
import SubmitButton from "../SubmitButton";
import { createTaskSchema } from "@/app/schemas/task.schema";
import { createTask, updateTask } from "@/app/services/task.service";
import { Task } from "@/app/interfaces/Task";
import { parseApiError } from "@/app/utils/parseApiError";

type TaskModalState = { error: string } | { success: true; task: Task } | null;

async function taskAction(
  _: TaskModalState,
  formData: FormData,
): Promise<TaskModalState> {
  const id = formData.get("id") as string | null;
  const done = formData.get("done") === "true";
  const result = createTaskSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) return { error: result.error.issues[0].message };

  try {
    const task = id
      ? await updateTask(id, { ...result.data, done })
      : await createTask({ ...result.data, done: false });

    return { success: true, task };
  } catch (error) {
    const fallback = id
      ? "Não foi possível atualizar a task. Tente novamente."
      : "Não foi possível criar a task. Tente novamente.";

    return { error: parseApiError(error, fallback) };
  }
}

export default function TaskModal({
  open,
  task,
  onCloseAction,
  onSuccessAction,
}: {
  open: boolean;
  task?: Task;
  onCloseAction: () => void;
  onSuccessAction: (task: Task) => void;
}) {
  const [done, setDone] = useState(task?.done ?? false);
  const [state, formAction] = useActionState(taskAction, null);

  useEffect(() => {
    if (state && "success" in state) {
      onSuccessAction(state.task);
      onCloseAction();
    }
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;

  const isEdit = !!task;
  const titleId = "task-modal-title";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-center"
      aria-modal="true"
      aria-labelledby={titleId}
      role="dialog"
    >
      <div
        className="absolute inset-0 bg-black/40"
        aria-hidden="true"
        onClick={onCloseAction}
      />
      <div className="relative w-full max-w-lg bg-white rounded-t-3xl lg:rounded-3xl p-6 pb-10 lg:pb-6">
        <div className="w-10 h-1 bg-stone-200 rounded-full mx-auto mb-6 lg:hidden" />

        <h2 id={titleId} className="text-lg font-bold text-stone-900 mb-5">
          {isEdit ? "Editar task" : "Nova task"}
        </h2>

        <form action={formAction} className="flex flex-col gap-4">
          {isEdit && <input type="hidden" name="id" value={task._id} />}

          <input type="hidden" name="done" value={String(done)} />

          <Field
            label="Título"
            name="title"
            type="text"
            placeholder="Ex: Estudar TypeScript"
            defaultValue={task?.title}
          />

          <Field
            label="Descrição"
            name="description"
            placeholder="Descreva o que precisa ser feito..."
            rows={3}
            defaultValue={task?.description}
          />

          {isEdit && (
            <button
              className="flex items-center gap-2.5 w-fit"
              type="button"
              aria-pressed={done}
              onClick={() => setDone((prev) => !prev)}
            >
              <span
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  done
                    ? "bg-stone-900 border-stone-900"
                    : "border-stone-300 hover:border-stone-500"
                }`}
                aria-hidden="true"
              >
                {done && (
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <span
                className={`text-sm font-medium transition-colors ${
                  done ? "text-stone-900" : "text-stone-400"
                }`}
              >
                Concluída
              </span>
            </button>
          )}

          {state && "error" in state && (
            <p className="text-sm text-red-500 -mt-1" role="alert">
              {state.error}
            </p>
          )}

          <div className="flex gap-3 mt-1">
            <button
              className="flex-1 py-2.5 border border-stone-200 text-stone-700 text-sm font-medium rounded-xl hover:bg-stone-50 transition-colors"
              type="button"
              onClick={onCloseAction}
            >
              Cancelar
            </button>
            <SubmitButton
              className="flex-1"
              label={isEdit ? "Salvar" : "Criar"}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
