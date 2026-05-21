import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Email inválido."),
  password: z.string().min(1, "Senha obrigatória."),
});

export const registerSchema = z.object({
  name: z.string().min(1, "Nome obrigatório."),
  email: z.email("Email inválido."),
  password: z.string().min(6, "Mínimo 6 caracteres."),
});
