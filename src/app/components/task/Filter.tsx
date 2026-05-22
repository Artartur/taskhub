import { StatusFilter } from "@/app/hooks/useTasks";

const STATUS_OPTIONS: { label: string; value: StatusFilter }[] = [
  { label: "Todas", value: "all" },
  { label: "Pendentes", value: "pending" },
  { label: "Concluídas", value: "done" },
];

export default function Filter({
  search,
  statusFilter,
  setSearch,
  setStatusFilter,
}: {
  search: string;
  statusFilter: StatusFilter;
  setSearch: (value: string) => void;
  setStatusFilter: (value: StatusFilter) => void;
}) {
  return (
    <div className="flex flex-col gap-3 mb-5">
      <input
        className="w-full px-3.5 py-2.5 border border-stone-200 bg-white rounded-xl text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 placeholder:text-stone-300 transition-all"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar por título..."
        aria-label="Buscar tasks por título"
      />
      <div role="group" aria-label="Filtrar por status" className="flex gap-2">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              statusFilter === opt.value
                ? "bg-stone-900 text-white"
                : "bg-white border border-stone-200 text-stone-500 hover:border-stone-400"
            }`}
            type="button"
            aria-pressed={statusFilter === opt.value}
            onClick={() => setStatusFilter(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
