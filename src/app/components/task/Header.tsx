export default function Header({ logout }: { logout: () => void }) {
  return (
    <header className="bg-white border-b border-stone-200 px-5 py-4 flex items-center justify-between sticky top-0 z-10">
      <span className="text-lg font-bold text-stone-900">TaskHub</span>
      <button
        className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
        type="button"
        onClick={logout}
      >
        Sair
      </button>
    </header>
  );
}
