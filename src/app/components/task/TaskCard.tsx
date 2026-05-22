import { Task } from "@/app/interfaces/Task";

export default function TaskCard({
  task,
  onDelete,
  onEdit,
  onToggle,
}: {
  task: Task;
  onDelete: () => void;
  onEdit: () => void;
  onToggle: () => void;
}) {
  return (
    <li className="bg-white rounded-2xl border border-stone-200 p-4 flex gap-3 items-start">
      <button
        type="button"
        aria-label={
          task.done ? "Marcar como pendente" : "Marcar como concluída"
        }
        aria-pressed={task.done}
        onClick={onToggle}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${
          task.done
            ? "bg-stone-900 border-stone-900"
            : "border-stone-300 hover:border-stone-500"
        }`}
      >
        {task.done && (
          <svg
            aria-hidden="true"
            className="w-2.5 h-2.5 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium leading-snug ${
            task.done ? "line-through text-stone-400" : "text-stone-900"
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
            {task.description}
          </p>
        )}
      </div>

      <div className="flex gap-1 shrink-0">
        <button
          className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
          aria-label={`Editar task: ${task.title}`}
          type="button"
          onClick={onEdit}
        >
          <svg
            aria-hidden="true"
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button
          className="p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          aria-label={`Deletar task: ${task.title}`}
          type="button"
          onClick={onDelete}
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
          </svg>
        </button>
      </div>
    </li>
  );
}
