import { Tab } from "@/app/interfaces/tab";

const tabs: { value: Tab; label: string }[] = [
  { value: "login", label: "Entrar" },
  { value: "register", label: "Cadastrar" },
];

export default function TabSwitcher({
  activeTab,
  onTabChangeAction,
}: {
  activeTab: Tab;
  onTabChangeAction: (tab: Tab) => void;
}) {
  return (
    <div className="bg-stone-200 rounded-xl p-1 flex gap-1 mb-5">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onTabChangeAction(tab.value)}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
            activeTab === tab.value
              ? "bg-white text-stone-900 shadow-sm"
              : "text-stone-500 hover:text-stone-700"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
