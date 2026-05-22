"use client";

import { logout } from "../services/auth.service";
import { useRouter } from "next/navigation";
import { useTasks } from "../hooks/useTasks";
import Toast from "../components/Toast";
import EmptyState from "../components/task/EmptyState";
import Filter from "../components/task/Filter";
import Header from "../components/task/Header";
import TaskCard from "../components/task/TaskCard";
import TaskModal from "../components/task/TaskModal";

export default function TasksPage() {
  const router = useRouter();
  const {
    tasks,
    completed,
    filteredTasks,
    toast,
    setToast,
    isModalOpen,
    editingTask,
    openModal,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    handleToggle,
    handleDelete,
    handleSuccess,
    handleEdit,
    handleClose,
  } = useTasks();

  const logoutAndGoToHome = async () => {
    await logout()
      .then((res) => {
        setToast({ message: res.data.message, type: "success" });
        setTimeout(() => router.push("/"), 1500);
      })
      .catch((e) => setToast({ message: e, type: "error" }));
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col">
      <Header logout={logoutAndGoToHome} />

      <main className="flex-1 px-5 py-6 max-w-lg w-full mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-stone-900">Minhas tasks</h1>
            <p className="text-sm text-stone-400 mt-0.5">
              {completed} de {tasks.length} concluídas
            </p>
          </div>
          <button
            className="bg-stone-900 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-stone-800 active:scale-95 transition-all"
            type="button"
            onClick={openModal}
          >
            + Nova task
          </button>
        </div>

        {tasks.length > 0 && (
          <Filter
            search={search}
            statusFilter={statusFilter}
            setSearch={setSearch}
            setStatusFilter={setStatusFilter}
          />
        )}

        {tasks.length === 0 ? (
          <EmptyState onNew={openModal} />
        ) : filteredTasks.length === 0 ? (
          <p className="text-sm text-stone-400 text-center mt-10">
            Nenhuma task encontrada.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={() => handleToggle(task)}
                onDelete={() => handleDelete(task._id)}
                onEdit={() => handleEdit(task)}
              />
            ))}
          </ul>
        )}
      </main>

      <TaskModal
        open={isModalOpen}
        task={editingTask}
        onCloseAction={handleClose}
        onSuccessAction={handleSuccess}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDismissAction={() => setToast(null)}
        />
      )}
    </div>
  );
}
