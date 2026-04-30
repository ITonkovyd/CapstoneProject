import productsDataJson from "../assets/data.json?raw";
import {
  renderProductSection,
  renderProductShowcaseScrollerSection,
} from "./helpers/home-components";
import type { ProductCardProps } from "./helpers/home-components.types";
import type { ProductSectionConfig, ProductsDataResponse } from "./home/types";
import { mountLayout } from "./shared";

const PRODUCT_SECTION_CONFIGS: ProductSectionConfig[] = [
  {
    targetId: "home-selected-products",
    title: "Selected Products",
    ctaLabel: "Add To Cart",
    buttonAction: "add-to-cart",
    limit: 4,
  },
  {
    targetId: "home-new-products",
    title: "New Products Arrival",
    ctaLabel: "View Product",
    buttonAction: "view-product",
    limit: 4,
  },
];

function shuffleProducts(products: ProductCardProps[]): ProductCardProps[] {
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

function getProductsByBlock(
  products: ProductCardProps[],
  blockName: string,
  limit: number,
): ProductCardProps[] {
  const matchingProducts = shuffleProducts(
    products.filter((product) => product.blocks?.includes(blockName)),
  );

  if (matchingProducts.length >= limit) {
    return matchingProducts.slice(0, limit);
  }

  const fallbackProducts = shuffleProducts(
    products.filter(
      (product) =>
        !matchingProducts.some(
          (selectedProduct) => selectedProduct.id === product.id,
        ),
    ),
  );

  return [...matchingProducts, ...fallbackProducts].slice(0, limit);
}

function parseProductsData(): ProductCardProps[] {
  const { data } = JSON.parse(productsDataJson) as ProductsDataResponse;

  return data;
}

function mountProductSection(
  products: ProductCardProps[],
  subtitle: string,
  sectionConfig: ProductSectionConfig,
): void {
  const sectionTarget = document.getElementById(sectionConfig.targetId);

  if (!sectionTarget) {
    return;
  }

  sectionTarget.innerHTML = renderProductSection({
    title: sectionConfig.title,
    subtitle,
    products: getProductsByBlock(
      products,
      sectionConfig.title,
      sectionConfig.limit,
    ),
    ctaLabel: sectionConfig.ctaLabel,
    buttonAction: sectionConfig.buttonAction,
  });
}

function mountHomeSections(): void {
  if (document.body.dataset.page !== "home") {
    return;
  }

  const pageContentTarget =
    document.querySelector<HTMLElement>("#page-content");
  const showcaseTarget = document.getElementById("home-showcase");

  if (!pageContentTarget || !showcaseTarget) {
    return;
  }

  const subtitle = "Duis vestibulum elit vel neque pharetra";
  const products = parseProductsData();

  showcaseTarget.innerHTML = renderProductShowcaseScrollerSection({
    title: "Travel suitcases",
    subtitle,
    products,
  });

  PRODUCT_SECTION_CONFIGS.forEach((sectionConfig) => {
    mountProductSection(products, subtitle, sectionConfig);
  });
}

function mountShowcaseSlider(): void {
  const slider = document.querySelector<HTMLElement>("[data-showcase-slider]");
  const scroller = slider?.querySelector<HTMLElement>("[data-showcase-scroller]");
  const prevButton = slider?.querySelector<HTMLButtonElement>("[data-showcase-prev]");
  const nextButton = slider?.querySelector<HTMLButtonElement>("[data-showcase-next]");

  if (!scroller || !prevButton || !nextButton) {
    return;
  }

  const getScrollStep = (): number => {
    const firstCard = scroller.querySelector<HTMLElement>(".showcase-card");

    if (!firstCard) {
      return scroller.clientWidth;
    }

    const style = window.getComputedStyle(scroller);
    const gap = parseFloat(style.columnGap) || 0;

    return firstCard.offsetWidth + gap;
  };

  const updateButtons = (): void => {
    prevButton.disabled = scroller.scrollLeft <= 0;
    nextButton.disabled =
      scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 1;
  };

  prevButton.addEventListener("click", () => {
    scroller.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
  });

  nextButton.addEventListener("click", () => {
    scroller.scrollBy({ left: getScrollStep(), behavior: "smooth" });
  });

  scroller.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons, { passive: true });
  updateButtons();
}

mountLayout();
mountHomeSections();
mountShowcaseSlider();
