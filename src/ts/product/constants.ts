export type ProductInfoReview = {
  author: string;
  dateLabel: string;
  dateTime: string;
  rating: number;
  text: string;
};

export const PRODUCT_GALLERIES: Record<string, string[]> = {
  SU001: [
    "/images/product/suitcase-small-card-1.png",
    "/images/product/yellow-open1.png",
    "/images/product/suitcase-small-4.png",
  ],
};

export const DEFAULT_REVIEWS: ProductInfoReview[] = [
  {
    author: "Ella Harper",
    dateLabel: "June 11, 2025",
    dateTime: "2025-06-11",
    rating: 4,
    text:
      "Proin iaculis nibh vitae lectus mollis bibendum. Quisque varius eget urna sit amet luctus. Suspendisse potenti curabitur ac placerat est, sit amet sodales risus.",
  },
];

export const SHIPPING_PARAGRAPHS = [
  "Orders are typically processed within 1 to 2 business days. Standard delivery usually arrives within 3 to 7 business days, depending on destination and carrier availability.",
  "Tracking details are shared after dispatch. Shipping times may vary during holidays, promotional periods, or severe weather conditions.",
];
