import { validateEmail } from "../helpers/validations";
import type { Product } from "../types";
import { DEFAULT_REVIEWS, SHIPPING_PARAGRAPHS } from "./constants";
import type { ProductInfoReview } from "./types";
import {
  escapeHtml,
  renderRatingStar,
  renderStaticRatingStars,
  splitDescriptionIntoParagraphs,
} from "./utils";

function renderDetailsPanel(product: Product): string {
  const paragraphs = splitDescriptionIntoParagraphs(product.description);

  return paragraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderReviewsPanel(
  product: Product,
  reviews: ProductInfoReview[],
): string {
  const reviewCount = reviews.length;
  const [featuredReview] = reviews;

  if (!featuredReview) {
    return `<p>No reviews yet for ${escapeHtml(product.name)}.</p>`;
  }

  return `
    <div class="product-info__reviews-layout">
      <div class="product-info__reviews-column">
        <h3 class="product-info__reviews-title">
          ${reviewCount} review${reviewCount === 1 ? "" : "s"} for ${escapeHtml(product.name)}
        </h3>

        <article class="product-info__review-card">
          <img
            class="product-info__review-avatar"
            src="/images/product/review-customer.png"
            alt="${escapeHtml(featuredReview.author)}"
          />

          <div class="product-info__review-content">
            <div class="product-info__review-meta">
              <div class="product-info__review-author-line">
                <span class="product-info__review-author">${escapeHtml(featuredReview.author)}</span>
                <span class="product-info__review-divider">/</span>
                <time class="product-info__review-date" datetime="${escapeHtml(featuredReview.dateTime)}">
                  ${escapeHtml(featuredReview.dateLabel)}
                </time>
              </div>

              <div class="product-info__review-stars" aria-label="Rated ${featuredReview.rating} out of 5">
                ${renderStaticRatingStars(featuredReview.rating)}
              </div>
            </div>

            <p class="product-info__review-text">${escapeHtml(featuredReview.text)}</p>
          </div>
        </article>
      </div>

      <div class="product-info__form-column">
        <h3 class="product-info__form-title">Add Review</h3>
        <p class="product-info__form-note">
          Your email address won't be shared with anybody. Required fields have the symbol
          <span aria-hidden="true">*</span>
        </p>

        <form class="product-info__review-form" novalidate>
          <div class="product-info__rating-row">
            <span class="product-info__rating-label">Rate Product</span>
            <div class="product-info__rating-stars-input" aria-label="Rate product">
              <button type="button" aria-label="Rate 1 star">${renderRatingStar(false)}</button>
              <button type="button" aria-label="Rate 2 stars">${renderRatingStar(false)}</button>
              <button type="button" aria-label="Rate 3 stars">${renderRatingStar(false)}</button>
              <button type="button" aria-label="Rate 4 stars">${renderRatingStar(false)}</button>
              <button type="button" aria-label="Rate 5 stars">${renderRatingStar(false)}</button>
            </div>
          </div>

          <label class="product-info__field">
            <span class="sr-only">Your Review</span>
            <textarea class="product-info__textarea" name="review" placeholder=" " required aria-describedby="review-error"></textarea>
            <span class="product-info__placeholder">
              Your Review<span aria-hidden="true">*</span>
            </span>
            <span class="product-info__field-error" id="review-error"></span>
          </label>

          <div class="product-info__form-grid">
            <label class="product-info__field">
              <span class="sr-only">Your Name</span>
              <input class="product-info__input" type="text" name="name" placeholder=" " required aria-describedby="name-error" />
              <span class="product-info__placeholder">
                Your Name<span aria-hidden="true">*</span>
              </span>
              <span class="product-info__field-error" id="name-error"></span>
            </label>

            <label class="product-info__field">
              <span class="sr-only">Your Email</span>
              <input class="product-info__input" type="email" name="email" placeholder=" " required aria-describedby="email-error" />
              <span class="product-info__placeholder">
                Your Email<span aria-hidden="true">*</span>
              </span>
              <span class="product-info__field-error" id="email-error"></span>
            </label>
          </div>

          <label class="product-info__checkbox">
            <input type="checkbox" name="remember" />
            <span>
              Save my name, email, and website in this browser for when I leave another comment.
            </span>
          </label>

          <button class="button--primary product-info__submit" type="submit">
            Submit
          </button>

          <p class="product-info__form-message" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
  `;
}

function renderShippingPanel(): string {
  return SHIPPING_PARAGRAPHS.map(
    (paragraph) => `<p>${escapeHtml(paragraph)}</p>`,
  ).join("");
}

function setReviewFieldError(
  field: HTMLInputElement | HTMLTextAreaElement,
  message: string,
): void {
  const fieldWrapper = field.closest<HTMLElement>(".product-info__field");
  const errorTarget = fieldWrapper?.querySelector<HTMLElement>(
    ".product-info__field-error",
  );

  field.setAttribute("aria-invalid", String(Boolean(message)));
  fieldWrapper?.classList.toggle("has-error", Boolean(message));

  if (errorTarget) {
    errorTarget.textContent = message;
  }
}

function setupReviewForm(reviewsPanel: HTMLElement): void {
  const form = reviewsPanel.querySelector<HTMLFormElement>(
    ".product-info__review-form",
  );

  if (!form) {
    return;
  }

  const reviewInput =
    form.querySelector<HTMLTextAreaElement>("[name='review']");
  const nameInput = form.querySelector<HTMLInputElement>("[name='name']");
  const emailInput = form.querySelector<HTMLInputElement>("[name='email']");
  const messageTarget = form.querySelector<HTMLElement>(
    ".product-info__form-message",
  );

  const setFormMessage = (
    message: string,
    type: "error" | "success" | "",
  ): void => {
    if (!messageTarget) {
      return;
    }

    messageTarget.textContent = message;
    messageTarget.classList.toggle("is-error", type === "error");
    messageTarget.classList.toggle("is-success", type === "success");
  };

  const validateReview = (): boolean => {
    if (!reviewInput) {
      return true;
    }

    const reviewValue = reviewInput.value.trim();

    if (!reviewValue) {
      setReviewFieldError(reviewInput, "Review is required.");
      return false;
    }

    if (reviewValue.length < 10) {
      setReviewFieldError(
        reviewInput,
        "Review must be at least 10 characters.",
      );
      return false;
    }

    setReviewFieldError(reviewInput, "");
    return true;
  };

  const validateName = (): boolean => {
    if (!nameInput) {
      return true;
    }

    if (!nameInput.value.trim()) {
      setReviewFieldError(nameInput, "Name is required.");
      return false;
    }

    setReviewFieldError(nameInput, "");
    return true;
  };

  const validateEmailField = (): boolean => {
    if (!emailInput) {
      return true;
    }

    const emailValue = emailInput.value.trim();

    if (!emailValue) {
      setReviewFieldError(emailInput, "Email is required.");
      return false;
    }

    if (!validateEmail(emailValue)) {
      setReviewFieldError(emailInput, "Please enter a valid email address.");
      return false;
    }

    setReviewFieldError(emailInput, "");
    return true;
  };

  const fields = [
    { input: reviewInput, validate: validateReview },
    { input: nameInput, validate: validateName },
    { input: emailInput, validate: validateEmailField },
  ];

  fields.forEach(({ input, validate }) => {
    input?.addEventListener("blur", validate);
    input?.addEventListener("input", () => {
      setFormMessage("", "");

      if (input.getAttribute("aria-invalid") === "true") {
        validate();
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isReviewValid = validateReview();
    const isNameValid = validateName();
    const isEmailValid = validateEmailField();

    if (!isReviewValid || !isNameValid || !isEmailValid) {
      setFormMessage(
        "Please fix the highlighted fields and try again.",
        "error",
      );
      form
        .querySelector<
          HTMLInputElement | HTMLTextAreaElement
        >("[aria-invalid='true']")
        ?.focus();
      return;
    }

    form.reset();
    fields.forEach(({ input }) => {
      if (input) {
        setReviewFieldError(input, "");
      }
    });
    setFormMessage("Thank you! Your review has been submitted.", "success");
  });
}

export function renderProductInfoContent(product: Product): void {
  const detailsPanel = document.querySelector<HTMLElement>(
    "[data-product-info-panel='details']",
  );
  const reviewsPanel = document.querySelector<HTMLElement>(
    "[data-product-info-panel='reviews']",
  );
  const shippingPanel = document.querySelector<HTMLElement>(
    "[data-product-info-panel='shipping']",
  );

  if (!detailsPanel || !reviewsPanel || !shippingPanel) {
    return;
  }

  detailsPanel.innerHTML = renderDetailsPanel(product);
  reviewsPanel.innerHTML = renderReviewsPanel(product, DEFAULT_REVIEWS);
  shippingPanel.innerHTML = renderShippingPanel();
  setupReviewForm(reviewsPanel);
}
