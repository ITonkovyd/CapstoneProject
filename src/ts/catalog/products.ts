import { PRODUCTS_PER_PAGE, ALL_OPTION_VALUE } from "./config";
import type { Product } from "../types";
import type { CatalogFilters, CatalogState, SortValue } from "./types";

function matchesFilter(
  productValue: string | undefined,
  filterValue: string,
): boolean {
  return filterValue === ALL_OPTION_VALUE || productValue === filterValue;
}

export function filterProducts(
  products: Product[],
  filters: CatalogFilters,
): Product[] {
  return products.filter(
    (product) =>
      matchesFilter(product.category, filters.category) &&
      matchesFilter(product.color, filters.color) &&
      matchesFilter(product.size, filters.size) &&
      (!filters.salesStatus || product.salesStatus === true),
  );
}

export function sortProducts(
  products: Product[],
  sortValue: SortValue,
): Product[] {
  const sortedProducts = [...products];

  if (sortValue === "price-asc") {
    return sortedProducts.sort((first, second) => first.price - second.price);
  }

  if (sortValue === "price-desc") {
    return sortedProducts.sort((first, second) => second.price - first.price);
  }

  if (sortValue === "popularity") {
    return sortedProducts.sort(
      (first, second) => (second.popularity ?? 0) - (first.popularity ?? 0),
    );
  }

  if (sortValue === "rating") {
    return sortedProducts.sort(
      (first, second) => (second.rating ?? 0) - (first.rating ?? 0),
    );
  }

  return sortedProducts;
}

export function searchProducts(
  products: Product[],
  searchValue: string,
): Product[] {
  const normalizedSearchValue = searchValue.trim().toLowerCase();

  if (!normalizedSearchValue) {
    return products;
  }

  return products.filter((product) =>
    product.name.toLowerCase().includes(normalizedSearchValue),
  );
}

export function getVisibleProducts(
  products: Product[],
  state: CatalogState,
): Product[] {
  const filteredProducts = filterProducts(products, state.filters);
  const searchedProducts = searchProducts(filteredProducts, state.search);

  return sortProducts(searchedProducts, state.sort);
}

export function getPageProducts(products: Product[], page: number): Product[] {
  const startIndex = (page - 1) * PRODUCTS_PER_PAGE;

  return products.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
}

export function shuffleProducts(products: Product[]): Product[] {
  const shuffledProducts = [...products];

  for (let index = shuffledProducts.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledProducts[index], shuffledProducts[randomIndex]] = [
      shuffledProducts[randomIndex],
      shuffledProducts[index],
    ];
  }

  return shuffledProducts;
}
