export type SelectFilterName = "size" | "color" | "category";

export type SortValue =
  | "default"
  | "price-asc"
  | "price-desc"
  | "popularity"
  | "rating";

export type DropdownOption<T extends string = string> = {
  value: T;
  label: string;
};

export type SelectFilterConfig = {
  name: SelectFilterName;
  label: string;
  options: DropdownOption[];
};

export type CatalogFilters = Record<SelectFilterName, string> & {
  salesStatus: boolean;
};

export type CatalogState = {
  filters: CatalogFilters;
  sort: SortValue;
  page: number;
  filtersHidden: boolean;
  search: string;
};
