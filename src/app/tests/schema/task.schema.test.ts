import { createTaskSchema } from "@/app/schemas/task.schema";

describe("createTaskSchema", () => {
  it("validates a task with correct data", () => {
    const result = createTaskSchema.safeParse({
      title: "Estudar TypeScript",
      description: "Revisar generics e utility types",
    });

    expect(result.success).toBe(true);
  });

  it("fails when title is empty", () => {
    const result = createTaskSchema.safeParse({
      title: "",
      description: "Descrição válida",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe("Título obrigatório.");
  });

  it("fails when description is empty", () => {
    const result = createTaskSchema.safeParse({
      title: "Título válido",
      description: "",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe("Descrição obrigatória.");
  });

  it("fails when title is missing", () => {
    const result = createTaskSchema.safeParse({
      description: "Descrição válida",
    });

    expect(result.success).toBe(false);
  });

  it("fails when description is missing", () => {
    const result = createTaskSchema.safeParse({
      title: "Título válido",
    });

    expect(result.success).toBe(false);
  });
});
