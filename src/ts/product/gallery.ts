import { type Product } from "../helpers/shop";
import { PRODUCT_GALLERIES } from "./constants";
import { escapeHtml } from "./utils";

export function getProductGallery(product: Product): string[] {
  return [product.imageUrl, ...(PRODUCT_GALLERIES[product.id] ?? [])];
}

export function setupGallery(
  galleryImages: string[],
  imageTarget: HTMLImageElement,
  thumbnailsTarget: HTMLElement,
  productName: string,
): void {
  thumbnailsTarget.innerHTML = galleryImages
    .map(
      (imageUrl, index) => `
        <button
          class="product-details__thumbnail ${index === 0 ? "is-active" : ""}"
          type="button"
          data-product-thumbnail
          data-image-src="${imageUrl}"
        >
          <img src="${imageUrl}" alt="${escapeHtml(productName)} preview ${index + 1}" />
        </button>
      `,
    )
    .join("");

  const thumbnailButtons = thumbnailsTarget.querySelectorAll<HTMLButtonElement>(
    "[data-product-thumbnail]",
  );

  thumbnailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const imageSrc = button.dataset.imageSrc;

      if (!imageSrc) {
        return;
      }

      imageTarget.src = imageSrc;
      imageTarget.alt = productName;

      thumbnailButtons.forEach((thumbnailButton) => {
        thumbnailButton.classList.toggle(
          "is-active",
          thumbnailButton === button,
        );
      });
    });
  });
}
