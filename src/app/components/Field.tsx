export default function Field({
  defaultValue,
  label,
  name,
  type,
  placeholder,
  rows,
}: {
  defaultValue?: string;
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  rows?: number;
}) {
  const fieldClass =
    "w-full px-3.5 py-2.5 border border-stone-200 bg-stone-50 rounded-xl text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white placeholder:text-stone-300 transition-all";

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-stone-700" htmlFor={name}>
        {label}
      </label>
      {rows ? (
        <textarea
          id={name}
          className={`${fieldClass} resize-none`}
          name={name}
          rows={rows}
          placeholder={placeholder}
          defaultValue={defaultValue}
        />
      ) : (
        <input
          id={name}
          className={fieldClass}
          name={name}
          type={type}
          placeholder={placeholder}
          defaultValue={defaultValue}
        />
      )}
    </div>
  );
}
