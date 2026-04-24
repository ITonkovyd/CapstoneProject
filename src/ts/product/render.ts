import {
  addProductToCart,
  getAllProducts,
  getProductById,
  type Product,
  syncCartCounter,
} from "../helpers/shop";
import { renderProductSection } from "../helpers/home-components";
import { DEFAULT_REVIEWS } from "./constants";
import { renderProductInfoContent } from "./content";
import { getProductGallery, setupGallery } from "./gallery";
import { setupQuantityControls } from "./quantity";
import { formatProductDescription, formatReviewCountLabel } from "./utils";

function renderRating(
  ratingStarsTarget: HTMLElement,
  ratingTextTarget: HTMLElement,
  rating?: number,
): void {
  if (typeof rating !== "number" || Number.isNaN(rating)) {
    ratingTextTarget.textContent = "N/A";
    return;
  }

  const safeRating = Math.max(0, Math.min(5, rating));
  const fullStars = Math.floor(safeRating);
  const hasHalfStar = !Number.isInteger(safeRating);

  const starElements = ratingStarsTarget.querySelectorAll<HTMLElement>(
    ".product-details__star",
  );

  starElements.forEach((star, index) => {
    star.classList.remove(
      "product-details__star--full",
      "product-details__star--half",
      "product-details__star--empty",
    );

    if (index < fullStars) {
      star.classList.add("product-details__star--full");
      return;
    }

    if (index === fullStars && hasHalfStar) {
      star.classList.add("product-details__star--half");
      return;
    }

    star.classList.add("product-details__star--empty");
  });

  ratingStarsTarget.setAttribute(
    "aria-label",
    `Rating: ${safeRating} out of 5`,
  );
  ratingTextTarget.textContent = safeRating.toString();
}

function setSelectValue(
  select: HTMLSelectElement,
  value: string | undefined,
): void {
  const normalizedValue = value?.trim();

  select.innerHTML = "";

  const placeholderOption = document.createElement("option");
  placeholderOption.textContent = "Choose option";
  placeholderOption.value = "";
  select.append(placeholderOption);

  if (!normalizedValue) {
    select.value = "";
    return;
  }

  const valueOption = document.createElement("option");
  valueOption.textContent = normalizedValue;
  valueOption.value = normalizedValue;
  valueOption.selected = true;
  select.append(valueOption);
}

function populateProductDetails(
  product: Product,
  elements: {
    imageTarget: HTMLImageElement;
    titleTarget: HTMLElement;
    ratingStarsTarget: HTMLElement;
    ratingTextTarget: HTMLElement;
    reviewsTarget: HTMLElement;
    priceTarget: HTMLElement;
    descriptionTarget: HTMLElement;
    sizeSelect: HTMLSelectElement;
    colorSelect: HTMLSelectElement;
    categorySelect: HTMLSelectElement;
    thumbnailsTarget: HTMLElement;
  },
): void {
  const {
    imageTarget,
    titleTarget,
    ratingStarsTarget,
    ratingTextTarget,
    reviewsTarget,
    priceTarget,
    descriptionTarget,
    sizeSelect,
    colorSelect,
    categorySelect,
    thumbnailsTarget,
  } = elements;

  imageTarget.src = product.imageUrl;
  imageTarget.alt = product.name;
  titleTarget.textContent = product.name;
  renderRating(ratingStarsTarget, ratingTextTarget, product.rating);
  reviewsTarget.textContent = formatReviewCountLabel(DEFAULT_REVIEWS.length);
  priceTarget.textContent = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(product.price);
  descriptionTarget.innerHTML = formatProductDescription(product.description);

  setSelectValue(sizeSelect, product.size);
  setSelectValue(colorSelect, product.color);
  setSelectValue(categorySelect, product.category);
  setupGallery(getProductGallery(product), imageTarget, thumbnailsTarget, product.name);
  renderProductInfoContent(product);
}

function getRandomProducts(products: Product[], limit: number): Product[] {
  const shuffledProducts = [...products];

  for (let index = shuffledProducts.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledProducts[index], shuffledProducts[randomIndex]] = [
      shuffledProducts[randomIndex],
      shuffledProducts[index],
    ];
  }

  return shuffledProducts.slice(0, limit);
}

function renderRelatedProducts(product: Product): void {
  const relatedProductsTarget = document.querySelector<HTMLElement>(
    "[data-related-products]",
  );

  if (!relatedProductsTarget) {
    return;
  }

  const randomProducts = getRandomProducts(
    getAllProducts().filter((item) => item.id !== product.id),
    4,
  );

  relatedProductsTarget.hidden = false;
  relatedProductsTarget.innerHTML = renderProductSection({
    title: "You May Also Like",
    products: randomProducts,
    ctaLabel: "Add To Cart",
    buttonAction: "add-to-cart",
  });
}

export function renderProductDetails(): void {
  if (document.body.dataset.page !== "product") {
    return;
  }

  const productDetailsTarget = document.querySelector<HTMLElement>(
    "[data-product-details]",
  );
  const productInfoSection =
    document.querySelector<HTMLElement>(".product-info");
  const relatedProductsSection = document.querySelector<HTMLElement>(
    "[data-related-products]",
  );

  if (!productDetailsTarget) {
    return;
  }

  const layoutTarget = productDetailsTarget.querySelector<HTMLElement>(
    ".product-details__layout",
  );
  const emptyStateTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-empty]",
  );
  const imageTarget = productDetailsTarget.querySelector<HTMLImageElement>(
    "[data-product-image]",
  );
  const thumbnailsTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-thumbnails]",
  );
  const titleTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-title]",
  );
  const ratingStarsTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-rating-stars]",
  );
  const ratingTextTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-rating-text]",
  );
  const reviewsTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-reviews]",
  );
  const priceTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-price]",
  );
  const descriptionTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-product-description]",
  );
  const sizeSelect = productDetailsTarget.querySelector<HTMLSelectElement>(
    "[data-product-size]",
  );
  const colorSelect = productDetailsTarget.querySelector<HTMLSelectElement>(
    "[data-product-color]",
  );
  const categorySelect = productDetailsTarget.querySelector<HTMLSelectElement>(
    "[data-product-category]",
  );
  const quantityValueTarget = productDetailsTarget.querySelector<HTMLElement>(
    "[data-quantity-value]",
  );
  const quantityDecreaseButton =
    productDetailsTarget.querySelector<HTMLButtonElement>(
      "[data-quantity-decrease]",
    );
  const quantityIncreaseButton =
    productDetailsTarget.querySelector<HTMLButtonElement>(
      "[data-quantity-increase]",
    );
  const addToCartButton = productDetailsTarget.querySelector<HTMLButtonElement>(
    "[data-add-product-to-cart]",
  );

  if (
    !layoutTarget ||
    !emptyStateTarget ||
    !imageTarget ||
    !thumbnailsTarget ||
    !titleTarget ||
    !ratingStarsTarget ||
    !ratingTextTarget ||
    !reviewsTarget ||
    !priceTarget ||
    !descriptionTarget ||
    !sizeSelect ||
    !colorSelect ||
    !categorySelect ||
    !quantityValueTarget ||
    !quantityDecreaseButton ||
    !quantityIncreaseButton ||
    !addToCartButton
  ) {
    return;
  }

  const searchParams = new URLSearchParams(window.location.search);
  const productId = searchParams.get("id");
  const product = productId ? getProductById(productId) : null;

  if (!product) {
    layoutTarget.hidden = true;
    emptyStateTarget.hidden = false;
    if (productInfoSection) {
      productInfoSection.hidden = true;
    }
    if (relatedProductsSection) {
      relatedProductsSection.hidden = true;
    }
    return;
  }

  layoutTarget.hidden = false;
  emptyStateTarget.hidden = true;
  if (productInfoSection) {
    productInfoSection.hidden = false;
  }
  if (relatedProductsSection) {
    relatedProductsSection.hidden = false;
  }

  populateProductDetails(product, {
    imageTarget,
    titleTarget,
    ratingStarsTarget,
    ratingTextTarget,
    reviewsTarget,
    priceTarget,
    descriptionTarget,
    sizeSelect,
    colorSelect,
    categorySelect,
    thumbnailsTarget,
  });
  renderRelatedProducts(product);

  const getQuantity = setupQuantityControls(
    quantityValueTarget,
    quantityDecreaseButton,
    quantityIncreaseButton,
  );

  addToCartButton.dataset.productId = product.id;

  addToCartButton.addEventListener("click", () => {
    Array.from({ length: getQuantity() }).forEach(() => {
      addProductToCart(product.id);
    });

    syncCartCounter();
  });
}
