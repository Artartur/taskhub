export default function EmptyState({ onNew }: { onNew: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-14 h-14 bg-stone-200 rounded-2xl flex items-center justify-center mb-4">
        <svg
          className="w-7 h-7 text-stone-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      </div>
      <p className="text-stone-700 font-medium text-sm">Nenhuma task ainda</p>
      <p className="text-stone-400 text-sm mt-1">
        Crie sua primeira task para começar
      </p>
      <button
        type="button"
        onClick={onNew}
        className="mt-5 bg-stone-900 text-white text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-stone-800 active:scale-95 transition-all"
      >
        + Nova task
      </button>
    </div>
  );
}
