import productsDataJson from "../../assets/data.json?raw";
import type { CartItem, Product, ProductDataResponse } from "../types";

const CART_STORAGE_KEY = "best-shop-cart";

export function getAllProducts(): ProductDataResponse["data"] {
  const { data } = JSON.parse(productsDataJson) as ProductDataResponse;

  return data;
}

export function getProductById(productId: string): Product | null {
  return getAllProducts().find((product) => product.id === productId) ?? null;
}

export function getProductDetailsUrl(productId: string): string {
  return `/html/product.html?id=${encodeURIComponent(productId)}`;
}

export function getCartItems(): CartItem[] {
  try {
    const rawCart = window.localStorage.getItem(CART_STORAGE_KEY);

    if (!rawCart) {
      return [];
    }

    const parsedCart = JSON.parse(rawCart) as CartItem[];

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch {
    return [];
  }
}

export function saveCartItems(cartItems: CartItem[]): void {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}

export function addProductToCart(productId: string): CartItem[] {
  const cartItems = getCartItems();
  const product = getProductById(productId);
  const existingCartItem = cartItems.find((item) => {
    if (item.id === productId) {
      return true;
    }

    const itemProduct = getProductById(item.id);

    return Boolean(
      product &&
        itemProduct &&
        itemProduct.name === product.name &&
        itemProduct.size === product.size &&
        itemProduct.color === product.color,
    );
  });

  if (existingCartItem) {
    existingCartItem.quantity += 1;
  } else {
    cartItems.push({
      id: productId,
      quantity: 1,
    });
  }

  saveCartItems(cartItems);

  return cartItems;
}

export function getCartItemsCount(cartItems: CartItem[] = getCartItems()): number {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
}

export function syncCartCounter(): void {
  const cartCounterTargets = document.querySelectorAll<HTMLElement>("[data-cart-count]");
  const cartItemsCount = getCartItemsCount();

  cartCounterTargets.forEach((target) => {
    target.textContent = String(cartItemsCount);
    target.hidden = cartItemsCount === 0;
  });
}
