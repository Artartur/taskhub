import { ZodType } from "zod";
import { parseApiError } from "./parseApiError";

export type FormState = { error: string } | { success: true } | null;

export function createFormAction<T>(
  schema: ZodType<T>,
  handler: (data: T) => Promise<unknown>,
  errorMessage: string,
) {
  return async (_: FormState, formData: FormData): Promise<FormState> => {
    const result = schema.safeParse(Object.fromEntries(formData));

    if (!result.success) return { error: result.error.issues[0].message };

    try {
      await handler(result.data);
    } catch (error) {
      return { error: parseApiError(error, errorMessage) };
    }

    return { success: true };
  };
}
