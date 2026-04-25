import type { Product } from "../types";

export type ProductCardProps = Pick<
  Product,
  | "id"
  | "name"
  | "description"
  | "price"
  | "imageUrl"
  | "category"
  | "salesStatus"
  | "popularity"
  | "blocks"
>;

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
