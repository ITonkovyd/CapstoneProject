import { escapeHtml, formatCurrency } from "./format";
import { getProductDetailsUrl } from "./shop";
import type {
  ProductCardProps,
  ProductSectionProps,
  ProductShowcaseScrollerSectionProps,
  SectionHeaderProps,
  ShowcaseCardProps,
  ShowcaseSectionProps,
} from "./home-components.types";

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

export function renderProductCard(
  product: ProductCardProps,
  ctaLabel: string,
  buttonAction: ProductSectionProps["buttonAction"],
): string {
  const productDetailsUrl = getProductDetailsUrl(product.id);

  const productActionMarkup =
    buttonAction === "view-product"
      ? `
        <a
          class="product-card__button button--primary"
          href="${productDetailsUrl}"
        >${escapeHtml(ctaLabel)}</a>
      `
      : `
        <button
          class="product-card__button button--primary"
          type="button"
          data-product-action="${buttonAction}"
          data-product-id="${product.id}"
        >${escapeHtml(ctaLabel)}</button>
      `;

  return `
    <article class="product-card" data-product-id="${product.id}" data-product-link tabindex="0" role="link" aria-label="View details for ${escapeHtml(product.name)}">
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
        <p class="product-card__price">${formatCurrency(product.price)}</p>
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
        <div class="home-showcase__slider" data-showcase-slider>
          <div class="home-showcase__scroller" data-showcase-scroller tabindex="0">
            ${props.products.map(renderProductShowcaseCard).join("")}
          </div>
          <nav class="home-showcase__nav" aria-label="Slider navigation">
            <button
              class="home-showcase__nav-button"
              type="button"
              data-showcase-prev
              aria-label="Previous slide"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <button
              class="home-showcase__nav-button"
              type="button"
              data-showcase-next
              aria-label="Next slide"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </div>
  `;
}
