import { LoginPayload } from "../interfaces/LoginPayload";
import { RegisterPayload } from "../interfaces/RegisterPayload";
import api from "../lib/api";

export async function login(payload: LoginPayload) {
  const { data } = await api.post("/auth/login", payload);

  return data;
}

export async function logout() {
  return await api.post("/auth/logout", {});
}

export async function register(payload: RegisterPayload) {
  const { data } = await api.post("/auth/register", payload);

  return data;
}
