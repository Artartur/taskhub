"use client";

import { useState } from "react";
import LoginForm from "./components/home/LoginForm";
import RegisterForm from "./components/home/RegisterForm";
import TabSwitcher from "./components/home/TabSwitcher";
import { Tab } from "./interfaces/tab";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("login");

  return (
    <main className="min-h-screen bg-stone-100 flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900">
            TaskHub
          </h1>
          <p className="text-stone-500 mt-1 text-sm leading-relaxed">
            {activeTab === "login"
              ? "Bem-vindo de volta. Suas tasks te esperam."
              : "Crie sua conta e comece a organizar."}
          </p>
        </div>

        <TabSwitcher activeTab={activeTab} onTabChangeAction={setActiveTab} />

        <div className="bg-white rounded-2xl p-6 shadow-xs border border-stone-200">
          {activeTab === "login" ? (
            <LoginForm onTabChangeAction={setActiveTab} />
          ) : (
            <RegisterForm onTabChangeAction={setActiveTab} />
          )}
        </div>
      </div>
    </main>
  );
}
