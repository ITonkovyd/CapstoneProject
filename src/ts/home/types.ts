import type { ProductCardProps } from "../helpers/home-components.types";

export type ProductsDataResponse = {
  data: ProductCardProps[];
};

export type ProductSectionConfig = {
  targetId: string;
  title: string;
  ctaLabel: string;
  buttonAction: "add-to-cart" | "view-product";
  limit: number;
};
