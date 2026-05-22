import { isAxiosError } from "axios";

export function parseApiError(error: unknown, fallback: string): string {
  if (isAxiosError(error)) {
    if (error.response?.status === 400) {
      const errors = error.response.data?.errors;
      if (Array.isArray(errors) && errors.length > 0) {
        return errors[0].message;
      }
    }
    if (error.response?.status === 404) {
      return "Task não encontrada.";
    }
  }
  return fallback;
}
