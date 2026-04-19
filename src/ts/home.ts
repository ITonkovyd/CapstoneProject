import productsDataJson from "../assets/data.json?raw";
import {
  renderProductSection,
  type ProductCardProps,
  renderProductShowcaseScrollerSection,
} from "./helpers/home-components";
import { mountLayout } from "./shared";

type ProductsDataResponse = {
  data: ProductCardProps[];
};

type ProductSectionConfig = {
  title: string;
  ctaLabel: string;
  buttonAction: "add-to-cart" | "view-product";
  limit: number;
};

const PRODUCT_SECTION_CONFIGS: ProductSectionConfig[] = [
  {
    title: "Selected Products",
    ctaLabel: "Add To Cart",
    buttonAction: "add-to-cart",
    limit: 4,
  },
  {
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

function renderHomeProductSections(
  products: ProductCardProps[],
  subtitle: string,
): string[] {
  return PRODUCT_SECTION_CONFIGS.map((sectionConfig) =>
    renderProductSection({
      title: sectionConfig.title,
      subtitle,
      products: getProductsByBlock(
        products,
        sectionConfig.title,
        sectionConfig.limit,
      ),
      ctaLabel: sectionConfig.ctaLabel,
      buttonAction: sectionConfig.buttonAction,
    }),
  );
}

function mountHomeSections(): void {
  if (document.body.dataset.page !== "home") {
    return;
  }

  const pageContentTarget =
    document.querySelector<HTMLElement>("#page-content");
  const dynamicSectionsTarget = pageContentTarget?.querySelector<HTMLElement>(
    "[data-home-dynamic]",
  );

  if (!dynamicSectionsTarget) {
    return;
  }

  const subtitle = "Duis vestibulum elit vel neque pharetra";
  const products = parseProductsData();

  dynamicSectionsTarget.innerHTML = [
    renderProductShowcaseScrollerSection({
      title: "Travel suitcases",
      subtitle,
      products,
    }),
    ...renderHomeProductSections(products, subtitle),
  ].join("");
}

mountLayout();
mountHomeSections();
