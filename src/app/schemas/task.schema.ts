import { z } from "zod";

export const createTaskSchema = z.object({
  description: z.string().min(1, "Descrição obrigatória."),
  title: z.string().min(1, "Título obrigatório."),
});
