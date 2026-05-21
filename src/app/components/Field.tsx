export default function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-stone-700">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 border border-stone-200 bg-stone-50 rounded-xl text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white placeholder:text-stone-300 transition-all"
      />
    </div>
  );
}
