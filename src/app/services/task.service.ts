import { CreateTaskPayload } from "../interfaces/CreateTaskPayload";
import api from "../lib/api";

export async function createTask(payload: CreateTaskPayload) {
  const { data } = await api.post("/tasks/", payload);

  return data;
}

export async function getTasks() {
  const { data } = await api.get("/tasks/");

  return data;
}

export async function updateTask(
  id: string,
  payload: Partial<CreateTaskPayload>,
) {
  const { data } = await api.put(`/tasks/${id}`, payload);

  return data;
}

export async function deleteTask(id: string) {
  const { data } = await api.delete(`/tasks/${id}`);

  return data;
}
