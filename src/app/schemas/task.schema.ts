import { z } from "zod";

export const createTaskSchema = z.object({
  description: z.string().min(1, "Descrição obrigatória."),
  done: z.boolean(),
  title: z.string().min(1, "Título obrigatório."),
});
