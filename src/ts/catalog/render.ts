import { renderProductCard } from "../helpers/home-components";
import { getProductDetailsUrl } from "../helpers/shop";
import { escapeHtml, formatCurrency, renderRatingStars } from "../product/utils";
import type { Product } from "../types";
import {
  ALL_OPTION_VALUE,
  PRODUCTS_PER_PAGE,
  SELECT_FILTERS,
  SORT_OPTIONS,
} from "./config";
import { shuffleProducts } from "./products";
import type { CatalogState, DropdownOption } from "./types";

function getOptionLabel(options: DropdownOption[], value: string): string {
  return (
    options.find((option) => option.value === value)?.label ?? "Choose option"
  );
}

function renderDropdown<T extends string>(
  name: string,
  label: string,
  options: DropdownOption<T>[],
  selectedValue: string,
  dataAttribute: string,
  includeEmptyOption = true,
): string {
  const buttonLabel =
    selectedValue === ALL_OPTION_VALUE
      ? "Choose option"
      : getOptionLabel(options, selectedValue);

  const getIsSelected = (optionValue: string): boolean => {
    return selectedValue === optionValue;
  };

  const emptyOptionClass = getIsSelected(ALL_OPTION_VALUE)
    ? " is-selected"
    : "";

  return `
    <div class="catalog-dropdown" data-dropdown="${escapeHtml(name)}">
      <span class="catalog-dropdown__label">${escapeHtml(label)}</span>
      <button
        class="product-details__select catalog-dropdown__button"
        type="button"
        ${dataAttribute}="${escapeHtml(name)}"
        data-dropdown-value="${escapeHtml(selectedValue)}"
      >
        <span>${escapeHtml(buttonLabel)}</span>
        <svg>
          <use href="#arrow"></use>
        </svg>
      </button>
      <div class="catalog-dropdown__menu">
        ${
          includeEmptyOption
            ? `
              <button
                class="catalog-dropdown__option${emptyOptionClass}"
                type="button"
                ${dataAttribute}="${escapeHtml(name)}"
                data-dropdown-value="${ALL_OPTION_VALUE}"
              >
                Choose option
              </button>
            `
            : ""
        }
        ${options
          .map(
            (option) => `
              <button
                class="catalog-dropdown__option${
                  getIsSelected(option.value) ? " is-selected" : ""
                }"
                type="button"
                ${dataAttribute}="${escapeHtml(name)}"
                data-dropdown-value="${escapeHtml(option.value)}"
              >
                ${escapeHtml(option.label)}
              </button>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

export function renderFilters(state: CatalogState): string {
  return `
    ${SELECT_FILTERS.map((filter) =>
      renderDropdown(
        filter.name,
        filter.label,
        filter.options,
        state.filters[filter.name],
        "data-filter-name",
      ),
    ).join("")}
    <fieldset class="catalog-filter catalog-filter--sales">
      <legend class="catalog-filter__label">Sales</legend>
      <label class="catalog-filter__radio">
        <input
          type="checkbox"
          name="salesStatus"
          data-sales-filter
          ${state.filters.salesStatus ? "checked" : ""}
        />
        <span class="catalog-filter__radio-mark"></span>
      </label>
    </fieldset>
  `;
}

export function renderFilterActions(state: CatalogState): string {
  return `
    <button class="button--primary filters-form__button" type="button" data-reset-filters>
      Clear Filters
    </button>
    <button
      class="button--primary filters-form__button"
      type="button"
      data-toggle-filters
    >
      ${state.filtersHidden ? "Show Filters" : "Hide Filters"}
    </button>
  `;
}

export function renderSort(state: CatalogState): string {
  return renderDropdown(
    "sort",
    "Sorting",
    SORT_OPTIONS,
    state.sort,
    "data-sort-name",
    false,
  );
}

export function renderProducts(products: Product[]): string {
  return products
    .map((product) => renderProductCard(product, "Add To Cart", "add-to-cart"))
    .join("");
}

export function renderResultsText(totalProducts: number, page: number): string {
  if (totalProducts === 0) {
    return "Showing 0 Results";
  }

  const start = (page - 1) * PRODUCTS_PER_PAGE + 1;
  const end = Math.min(page * PRODUCTS_PER_PAGE, totalProducts);

  return `Showing ${start}-${end} Of ${totalProducts} Results`;
}

export function renderPagination(
  totalProducts: number,
  currentPage: number,
): string {
  const pageCount = Math.max(1, Math.ceil(totalProducts / PRODUCTS_PER_PAGE));

  const isActivePage = (page: number): boolean => page === currentPage;

  return Array.from({ length: pageCount }, (_, index) => index + 1)
    .map(
      (page) => `
        <button
          class="catalog-pagination__page${isActivePage(page) ? " is-active" : ""}"
          type="button"
          data-pagination-page="${page}"
          aria-current="${isActivePage(page) ? "page" : "false"}"
        >
          ${page}
        </button>
      `,
    )
    .join("");
}

export function renderTopBestSets(products: Product[]): string {
  const topSets = shuffleProducts(products);

  while (topSets.length < 4 && topSets.length > 0) {
    topSets.push(...shuffleProducts(topSets).slice(0, 4 - topSets.length));
  }

  return topSets
    .slice(0, 4)
    .map(
      (product) => `
        <a class="catalog-set" href="${getProductDetailsUrl(product.id)}">
          <img
            class="catalog-set__image"
            src="${product.imageUrl}"
            alt="${escapeHtml(product.name)}"
            loading="lazy"
          />
          <div class="catalog-set__content">
            <h3 class="catalog-set__title">${escapeHtml(product.name)}</h3>
            <p class="catalog-set__rating" aria-label="Rating ${product.rating ?? 0} out of 5">
              ${renderRatingStars(product.rating ?? 0)}
            </p>
            <p class="catalog-set__price">${formatCurrency(product.price)}</p>
          </div>
        </a>
      `,
    )
    .join("");
}
