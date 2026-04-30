import { getAllProducts, getProductDetailsUrl } from "./helpers/shop";
import { mountProductSprite } from "./product/sprite";
import { mountLayout } from "./shared";
import { DEFAULT_FILTERS, PRODUCTS_PER_PAGE } from "./catalog/config";
import { getPageProducts, getVisibleProducts } from "./catalog/products";
import {
  renderFilterActions,
  renderFilters,
  renderPagination,
  renderProducts,
  renderResultsText,
  renderSort,
  renderTopBestSets,
} from "./catalog/render";
import type { CatalogState, SelectFilterName, SortValue } from "./catalog/types";

function mountCatalog(): void {
  if (document.body.dataset.page !== "catalog") {
    return;
  }

  const filtersTarget = document.querySelector<HTMLElement>(
    "[data-catalog-filters]",
  );
  const actionsTarget = document.querySelector<HTMLElement>(
    "[data-catalog-actions]",
  );
  const controlsTarget = document.querySelector<HTMLElement>(
    "[data-catalog-controls]",
  );
  const sortTarget = document.querySelector<HTMLElement>("[data-catalog-sort]");
  const productsTarget = document.querySelector<HTMLElement>(
    "[data-catalog-products]",
  );
  const emptyTarget = document.querySelector<HTMLElement>(
    "[data-catalog-empty]",
  );
  const resultsTarget = document.querySelector<HTMLElement>(
    "[data-catalog-results]",
  );
  const pagesTarget = document.querySelector<HTMLElement>(
    "[data-pagination-pages]",
  );
  const previousButton = document.querySelector<HTMLButtonElement>(
    "[data-pagination-prev]",
  );
  const nextButton = document.querySelector<HTMLButtonElement>(
    "[data-pagination-next]",
  );
  const searchForm = document.querySelector<HTMLFormElement>(
    "[data-catalog-search]",
  );
  const searchInput =
    searchForm?.querySelector<HTMLInputElement>("[name='search']");
  const topSetsTarget = document.querySelector<HTMLElement>(
    "[data-top-best-sets]",
  );

  if (
    !filtersTarget ||
    !actionsTarget ||
    !controlsTarget ||
    !sortTarget ||
    !productsTarget ||
    !emptyTarget ||
    !resultsTarget ||
    !pagesTarget ||
    !previousButton ||
    !nextButton ||
    !searchForm ||
    !searchInput ||
    !topSetsTarget
  ) {
    return;
  }

  const products = getAllProducts();
  const state: CatalogState = {
    filters: { ...DEFAULT_FILTERS },
    sort: "default",
    page: 1,
    filtersHidden: false,
    search: "",
  };

  const updateCatalog = (): void => {
    const visibleProducts = getVisibleProducts(products, state);
    const pageCount = Math.max(
      1,
      Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE),
    );

    state.page = Math.min(state.page, pageCount);

    const pageProducts = getPageProducts(visibleProducts, state.page);

    filtersTarget.innerHTML = renderFilters(state);
    actionsTarget.innerHTML = renderFilterActions(state);
    sortTarget.innerHTML = renderSort(state);
    controlsTarget.hidden = state.filtersHidden;
    productsTarget.innerHTML = renderProducts(pageProducts);
    resultsTarget.textContent = renderResultsText(
      visibleProducts.length,
      state.page,
    );
    pagesTarget.innerHTML = renderPagination(
      visibleProducts.length,
      state.page,
    );

    emptyTarget.hidden = visibleProducts.length > 0;
    previousButton.disabled = state.page === 1;
    nextButton.disabled =
      state.page === pageCount || visibleProducts.length === 0;
  };

  filtersTarget.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const filterOption =
      target.closest<HTMLButtonElement>("[data-filter-name]");

    if (
      filterOption?.dataset.filterName &&
      filterOption.dataset.dropdownValue
    ) {
      const filterName = filterOption.dataset.filterName as SelectFilterName;

      state.filters[filterName] = filterOption.dataset.dropdownValue;
      state.page = 1;
      updateCatalog();
    }
  });

  actionsTarget.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const resetButton = target.closest<HTMLButtonElement>(
      "[data-reset-filters]",
    );
    const toggleButton = target.closest<HTMLButtonElement>(
      "[data-toggle-filters]",
    );

    if (resetButton) {
      state.filters = { ...DEFAULT_FILTERS };
      state.sort = "default";
      state.page = 1;
      state.search = "";
      searchInput.value = "";
      updateCatalog();
      return;
    }

    if (toggleButton) {
      state.filtersHidden = !state.filtersHidden;
      updateCatalog();
    }
  });

  filtersTarget.addEventListener("change", (event) => {
    const target = event.target;

    if (
      !(target instanceof HTMLInputElement) ||
      !target.matches("[data-sales-filter]")
    ) {
      return;
    }

    state.filters.salesStatus = target.checked;
    state.page = 1;
    updateCatalog();
  });

  sortTarget.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const sortOption = target.closest<HTMLButtonElement>("[data-sort-name]");
    const sortValue = sortOption?.dataset.dropdownValue as
      | SortValue
      | undefined;

    if (!sortValue) {
      return;
    }

    state.sort = sortValue;
    state.page = 1;
    updateCatalog();
  });

  pagesTarget.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const pageButton = target.closest<HTMLButtonElement>(
      "[data-pagination-page]",
    );
    const page = Number(pageButton?.dataset.paginationPage);

    if (!page) {
      return;
    }

    state.page = page;
    updateCatalog();
  });

  previousButton.addEventListener("click", () => {
    state.page = Math.max(1, state.page - 1);
    updateCatalog();
  });

  nextButton.addEventListener("click", () => {
    const visibleProducts = getVisibleProducts(products, state);
    const pageCount = Math.max(
      1,
      Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE),
    );

    state.page = Math.min(pageCount, state.page + 1);
    updateCatalog();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const visibleProducts = getVisibleProducts(products, state);

    if (visibleProducts.length === 1 && visibleProducts[0]) {
      window.location.href = getProductDetailsUrl(visibleProducts[0].id);
      return;
    }

    if (visibleProducts.length === 0) {
      const popup = document.getElementById("search-not-found-popup");
      const closeButton = document.getElementById("search-popup-close");

      if (popup) {
        popup.hidden = false;

        const closePopup = (): void => {
          popup.hidden = true;
        };

        closeButton?.addEventListener("click", closePopup, { once: true });

        popup.addEventListener(
          "click",
          (e) => {
            if (e.target === popup) {
              closePopup();
            }
          },
          { once: true },
        );

        document.addEventListener(
          "keydown",
          (e) => {
            if (e.key === "Escape") {
              closePopup();
            }
          },
          { once: true },
        );
      }
    }
  });

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    state.page = 1;
    updateCatalog();
  });

  topSetsTarget.innerHTML = renderTopBestSets(products);
  updateCatalog();
}

mountLayout();
mountProductSprite();
mountCatalog();
