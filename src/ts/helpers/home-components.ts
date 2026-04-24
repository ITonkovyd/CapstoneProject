import { getProductDetailsUrl } from "./shop";

export type ProductCardProps = {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl: string;
  category?: string;
  salesStatus?: boolean;
  popularity?: number;
  blocks?: string[];
};

export type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

export type ShowcaseCardProps = {
  title: string;
  description: string;
  imageUrl: string;
  alt: string;
};

export type ShowcaseSectionProps = SectionHeaderProps & {
  cards: ShowcaseCardProps[];
};

export type ProductSectionProps = SectionHeaderProps & {
  products: ProductCardProps[];
  ctaLabel: string;
  buttonAction: "add-to-cart" | "view-product";
};

export type ProductScrollerSectionProps = ProductSectionProps;
export type ProductShowcaseScrollerSectionProps = SectionHeaderProps & {
  products: ProductCardProps[];
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderSectionHeader(props: SectionHeaderProps): string {
  return `
    <div class="home-section__heading">
      <h2 class="home-section__title">${escapeHtml(props.title)}</h2>
      ${
        props.subtitle
          ? `<p class="home-section__subtitle">${escapeHtml(props.subtitle)}</p>`
          : ""
      }
    </div>
  `;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

function truncateText(value: string, maxLength: number): string {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength).trimEnd()}...`;
}

function renderShowcaseCard(card: ShowcaseCardProps): string {
  return `
    <article class="showcase-card">
      <img
        class="showcase-card__image"
        src="${card.imageUrl}"
        alt="${escapeHtml(card.alt)}"
        loading="lazy"
      />
      <div class="showcase-card__overlay">
        <h3 class="showcase-card__title">${escapeHtml(card.title)}</h3>
        <p class="showcase-card__description">${escapeHtml(card.description)}</p>
      </div>
    </article>
  `;
}

export function renderShowcaseSection(props: ShowcaseSectionProps): string {
  return `
    <div class="home-section home-section--showcase" aria-label="${escapeHtml(props.title)}">
      <div class="container">
        ${renderSectionHeader(props)}
        <div class="home-showcase__grid">
          ${props.cards.map(renderShowcaseCard).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderProductCard(
  product: ProductCardProps,
  ctaLabel: string,
  buttonAction: ProductSectionProps["buttonAction"],
): string {
  const productDetailsUrl = getProductDetailsUrl(product.id);

  const productActionMarkup =
    buttonAction === "view-product"
      ? `
        <a
          class="product-card__button button__primary"
          href="${productDetailsUrl}"
        >${escapeHtml(ctaLabel)}</a>
      `
      : `
        <button
          class="product-card__button button__primary"
          type="button"
          data-product-action="${buttonAction}"
          data-product-id="${product.id}"
        >${escapeHtml(ctaLabel)}</button>
      `;

  return `
    <article class="product-card" data-product-id="${product.id}">
      ${
        product.salesStatus
          ? "<span class='product-card__badge'>Sale</span>"
          : ""
      }
      <div class="product-card__image-wrap">
        <img
          class="product-card__image"
          src="${product.imageUrl}"
          alt="${escapeHtml(product.name)}"
          loading="lazy"
        />
      </div>
      <div class="product-card__content">
        <h3 class="product-card__title">${escapeHtml(product.name)}</h3>
        <p class="product-card__price">${formatPrice(product.price)}</p>
        ${productActionMarkup}
      </div>
    </article>
  `;
}

export function renderProductSection(props: ProductSectionProps): string {
  return `
    <div class="home-section" aria-label="${escapeHtml(props.title)}">
      <div class="container">
        ${renderSectionHeader(props)}
        <div class="home-products__grid">
          ${props.products
            .map((product) =>
              renderProductCard(product, props.ctaLabel, props.buttonAction),
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function renderProductShowcaseCard(product: ProductCardProps): string {
  const showcaseDescription = product.description
    ? truncateText(product.description, 110)
    : (product.category ?? "");

  return `
    <article class="showcase-card">
      <a
        class="showcase-card__link"
        href="${getProductDetailsUrl(product.id)}"
        aria-label="View details for ${escapeHtml(product.name)}"
      >
        <img
          class="showcase-card__image"
          src="${product.imageUrl}"
          alt="${escapeHtml(product.name)}"
          loading="lazy"
        />
        <div class="showcase-card__overlay">
          <h3 class="showcase-card__title">${escapeHtml(product.name)}</h3>
          <p class="showcase-card__description">${escapeHtml(showcaseDescription)}</p>
        </div>
      </a>
    </article>
  `;
}

export function renderProductShowcaseScrollerSection(
  props: ProductShowcaseScrollerSectionProps,
): string {
  return `
    <div class="home-section home-section--showcase" aria-label="${escapeHtml(props.title)}">
      <div class="container">
        ${renderSectionHeader(props)}
        <div class="home-showcase__scroller" tabindex="0">
          ${props.products.map(renderProductShowcaseCard).join("")}
        </div>
      </div>
    </div>
  `;
}
