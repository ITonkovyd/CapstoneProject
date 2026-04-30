import { validateEmail } from "../helpers/validations";

export type FormField = HTMLInputElement | HTMLTextAreaElement;
export type FormMessageStatus = "error" | "success" | "";

type FieldErrorOptions = {
  errorElement?: HTMLElement | null;
  errorSelector?: string;
  fieldWrapperSelector?: string;
  hideEmptyError?: boolean;
  wrapperErrorClass?: string;
};

type EmailValidationMessages = {
  required: string;
  invalid: string;
};

type FormMessageOptions = {
  hideEmptyMessage?: boolean;
};

function getFieldWrapper(
  field: FormField,
  selector?: string,
): HTMLElement | null {
  return selector ? field.closest<HTMLElement>(selector) : null;
}

function getFieldErrorElement(
  field: FormField,
  options: FieldErrorOptions,
): HTMLElement | null {
  if (options.errorElement !== undefined) {
    return options.errorElement;
  }

  if (!options.errorSelector) {
    return null;
  }

  return (
    getFieldWrapper(field, options.fieldWrapperSelector)?.querySelector(
      options.errorSelector,
    ) ?? null
  );
}

export function setFieldError(
  field: FormField,
  message: string,
  options: FieldErrorOptions = {},
): void {
  const hasError = Boolean(message);
  const fieldWrapper = getFieldWrapper(field, options.fieldWrapperSelector);
  const errorElement = getFieldErrorElement(field, options);

  field.setAttribute("aria-invalid", String(hasError));

  if (options.wrapperErrorClass) {
    fieldWrapper?.classList.toggle(options.wrapperErrorClass, hasError);
  }

  if (errorElement) {
    errorElement.textContent = message;

    if (options.hideEmptyError) {
      errorElement.toggleAttribute("hidden", !hasError);
    }
  }
}

export function validateRequiredField(
  field: FormField,
  message: string,
  options: FieldErrorOptions = {},
): boolean {
  const isValid = field.value.trim().length > 0;

  setFieldError(field, isValid ? "" : message, options);

  return isValid;
}

export function validateEmailField(
  field: HTMLInputElement,
  messages: EmailValidationMessages,
  options: FieldErrorOptions = {},
): boolean {
  const emailValue = field.value.trim();

  if (!emailValue) {
    setFieldError(field, messages.required, options);
    return false;
  }

  if (!validateEmail(emailValue)) {
    setFieldError(field, messages.invalid, options);
    return false;
  }

  setFieldError(field, "", options);
  return true;
}

export function setFormMessage(
  messageTarget: HTMLElement | null,
  message: string,
  status: FormMessageStatus,
  options: FormMessageOptions = {},
): void {
  if (!messageTarget) {
    return;
  }

  messageTarget.textContent = message;
  messageTarget.classList.toggle("is-error", status === "error");
  messageTarget.classList.toggle("is-success", status === "success");

  if (options.hideEmptyMessage) {
    messageTarget.toggleAttribute("hidden", !message);
  }
}
