export type FormActionStatus = "idle" | "success" | "error" | "info";

export type FormActionState = {
  status: FormActionStatus;
  message?: string;
  fieldErrors?: Record<string, string>;
  responseId?: string;
};

export const INITIAL_FORM_STATE: FormActionState = { status: "idle" };
