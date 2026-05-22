import { useEffect, useState } from "react";
import { Task } from "../interfaces/Task";
import { ToastState } from "../interfaces/Toast";
import { deleteTask, getTasks, updateTask } from "../services/task.service";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const completed = tasks.filter((t) => t.done).length;

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingTask(undefined);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setToast({ message: "Erro ao deletar task.", type: "error" });
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSuccess = (task: Task) => {
    if (editingTask) {
      setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
      setToast({ message: "Task atualizada com sucesso!", type: "success" });
    } else {
      setTasks((prev) => [...prev, task]);
      setToast({ message: "Task criada com sucesso!", type: "success" });
    }
    setEditingTask(undefined);
  };

  const handleToggle = async (task: Task) => {
    const done = !task.done;
    try {
      await updateTask(task._id, {
        title: task.title,
        description: task.description,
        done,
      });
      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? { ...t, done } : t)),
      );
    } catch {
      setToast({ message: "Erro ao atualizar task.", type: "error" });
    }
  };

  const openModal = () => setIsModalOpen(true);

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(() =>
        setToast({ message: "Erro ao carregar tasks.", type: "error" }),
      );
  }, []);

  return {
    completed,
    editingTask,
    handleClose,
    handleDelete,
    handleEdit,
    handleSuccess,
    handleToggle,
    isModalOpen,
    openModal,
    setToast,
    tasks,
    toast,
  };
}
