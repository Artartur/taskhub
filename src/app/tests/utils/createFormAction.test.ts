import { z } from "zod";
import { createFormAction } from "@/app/utils/createFormAction";

const schema = z.object({
  name: z.string().min(1, "Nome obrigatório."),
});

describe("createFormAction", () => {
  it("returns error when schema validation fails", async () => {
    const action = createFormAction(schema, jest.fn(), "Erro genérico.");
    const formData = new FormData();
    formData.set("name", "");

    const result = await action(null, formData);

    expect(result).toEqual({ error: "Nome obrigatório." });
  });

  it("returns error message when handler throws exception", async () => {
    const handler = jest.fn().mockRejectedValue(new Error("API error"));
    const action = createFormAction(schema, handler, "Erro genérico.");
    const formData = new FormData();
    formData.set("name", "Teste");

    const result = await action(null, formData);

    expect(result).toEqual({ error: "Erro genérico." });
  });

  it("returns success when handler resolves", async () => {
    const handler = jest.fn().mockResolvedValue(undefined);
    const action = createFormAction(schema, handler, "Erro genérico.");
    const formData = new FormData();
    formData.set("name", "Teste");

    const result = await action(null, formData);

    expect(result).toEqual({ success: true });
  });

  it("calls handler with validated data", async () => {
    const handler = jest.fn().mockResolvedValue(undefined);
    const action = createFormAction(schema, handler, "Erro genérico.");
    const formData = new FormData();
    formData.set("name", "Artur");

    await action(null, formData);

    expect(handler).toHaveBeenCalledWith({ name: "Artur" });
  });

  it("does not call handler when validation fails", async () => {
    const handler = jest.fn();
    const action = createFormAction(schema, handler, "Erro genérico.");
    const formData = new FormData();
    formData.set("name", "");

    await action(null, formData);

    expect(handler).not.toHaveBeenCalled();
  });
});
