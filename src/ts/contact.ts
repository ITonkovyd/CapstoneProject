import { mountLayout } from "./shared";
import contactHtml from "../html/contact-content.html?raw";
import {
  setFieldError,
  setFormMessage,
  validateEmailField,
  validateRequiredField as validateRequiredFieldBase,
  type FormField,
} from "./components/form-validation";
import { renderPageHero } from "./components/page-hero";

const CONTACT_HERO_HTML = renderPageHero({
  titleId: "contact-title",
  title: "Contact Us",
  text: "Duis vestibulum elit vel neque pharetra vulputate. Duis rutrum non risus in imperdiet.",
  imageUrl: "/images/contact/banner-image.jpg",
});

type ContactFieldName = "name" | "email" | "topic" | "message";

const FIELD_ERROR_MESSAGES: Record<ContactFieldName, string> = {
  name: "Name is required.",
  email: "Email is required.",
  topic: "Topic is required.",
  message: "Message is required.",
};

const CONTACT_FIELD_ERROR_OPTIONS = {
  errorSelector: ".contact-form__error",
  fieldWrapperSelector: ".contact-form__field",
  hideEmptyError: true,
};

function validateRequiredField(
  field: FormField,
): boolean {
  const fieldName = field.name as ContactFieldName;

  return validateRequiredFieldBase(
    field,
    FIELD_ERROR_MESSAGES[fieldName] ?? "This field is required.",
    CONTACT_FIELD_ERROR_OPTIONS,
  );
}

function validateContactEmailField(field: HTMLInputElement): boolean {
  return validateEmailField(
    field,
    {
      required: FIELD_ERROR_MESSAGES.email,
      invalid: "Please enter a valid email address.",
    },
    CONTACT_FIELD_ERROR_OPTIONS,
  );
}

function mountContactForm(pageContentTarget: HTMLElement): void {
  const form = pageContentTarget.querySelector<HTMLFormElement>(".contact-form");
  const formMessage = pageContentTarget.querySelector<HTMLElement>(
    ".contact-form__message",
  );

  if (!form) {
    return;
  }

  const nameInput = form.elements.namedItem("name") as HTMLInputElement | null;
  const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
  const topicInput = form.elements.namedItem("topic") as HTMLInputElement | null;
  const messageInput = form.elements.namedItem(
    "message",
  ) as HTMLTextAreaElement | null;
  const fields = [nameInput, emailInput, topicInput, messageInput].filter(
    (field): field is HTMLInputElement | HTMLTextAreaElement => Boolean(field),
  );

  const updateFormMessage = (
    message: string,
    status: "error" | "success" | "",
  ): void => {
    setFormMessage(formMessage, message, status, {
      hideEmptyMessage: true,
    });
  };

  fields.forEach((field) => {
    const validateField = (): boolean => {
      return field.name === "email"
        ? validateContactEmailField(field as HTMLInputElement)
        : validateRequiredField(field);
    };

    field.addEventListener("blur", validateField);
    field.addEventListener("input", () => {
      if (formMessage) {
        updateFormMessage("", "");
      }

      validateField();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = nameInput ? validateRequiredField(nameInput) : false;
    const isEmailValid = emailInput ? validateContactEmailField(emailInput) : false;
    const isTopicValid = topicInput ? validateRequiredField(topicInput) : false;
    const isMessageValid = messageInput
      ? validateRequiredField(messageInput)
      : false;
    const isFormValid =
      isNameValid && isEmailValid && isTopicValid && isMessageValid;

    if (!isFormValid) {
      updateFormMessage("Please fix the highlighted fields.", "error");
      form.querySelector<FormField>("[aria-invalid='true']")?.focus();
      return;
    }

    form.reset();
    fields.forEach((field) => setFieldError(field, "", CONTACT_FIELD_ERROR_OPTIONS));
    updateFormMessage("Thank you! Your message has been sent.", "success");
  });
}

function mountContactPage(): void {
  if (document.body.dataset.page !== "contact") {
    return;
  }

  const pageContentTarget =
    document.querySelector<HTMLElement>("#page-content");

  if (!pageContentTarget) {
    return;
  }

  pageContentTarget.innerHTML = contactHtml;

  const heroTarget = pageContentTarget.querySelector<HTMLElement>(
    "[data-page-hero]",
  );

  if (heroTarget) {
    heroTarget.outerHTML = CONTACT_HERO_HTML;
  }

  mountContactForm(pageContentTarget);
}

mountLayout();
mountContactPage();
