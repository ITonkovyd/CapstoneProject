import type {
  CatalogFilters,
  DropdownOption,
  SelectFilterConfig,
  SortValue,
} from "./types";

export const ALL_OPTION_VALUE = "all";
export const PRODUCTS_PER_PAGE = 12;

export const DEFAULT_FILTERS: CatalogFilters = {
  size: ALL_OPTION_VALUE,
  color: ALL_OPTION_VALUE,
  category: ALL_OPTION_VALUE,
  salesStatus: false,
};

export const SELECT_FILTERS: SelectFilterConfig[] = [
  {
    name: "category",
    label: "Category",
    options: [
      { value: "carry-ons", label: "Carry-ons" },
      { value: "suitcases", label: "Suitcases" },
      { value: "luggage sets", label: "Luggage Sets" },
      { value: "kids' luggage", label: "Kids' Luggage" },
    ],
  },
  {
    name: "color",
    label: "Color",
    options: [
      { value: "red", label: "Red" },
      { value: "blue", label: "Blue" },
      { value: "green", label: "Green" },
      { value: "black", label: "Black" },
      { value: "grey", label: "Grey" },
      { value: "yellow", label: "Yellow" },
      { value: "pink", label: "Pink" },
    ],
  },
  {
    name: "size",
    label: "Size",
    options: [
      { value: "S", label: "S" },
      { value: "M", label: "M" },
      { value: "L", label: "L" },
      { value: "XL", label: "XL" },
      { value: "S-L", label: "S-L" },
      { value: "S, M, XL", label: "S, M, XL" },
    ],
  },
];

export const SORT_OPTIONS: DropdownOption<SortValue>[] = [
  { value: "default", label: "Default Sorting" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popularity", label: "Popularity" },
  { value: "rating", label: "Rating" },
];
