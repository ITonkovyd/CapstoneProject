import { mountLayout } from "./shared";
import {
  getCartItems,
  getProductById,
  saveCartItems,
  syncCartCounter,
} from "./helpers/shop";
import type { CartItem, Product } from "./types";

mountLayout();

const CART_TITLE = "My Cart";
const SHIPPING_PRICE = 30;
const ORDER_DISCOUNT_THRESHOLD = 3000;
const ORDER_DISCOUNT_RATE = 0.1;
const EMPTY_CART_MESSAGE =
  "Your cart is empty. Use the catalog to add new items.";
const THANK_YOU_MESSAGE = "Thank you for your purchase.";

type CartRow = {
  item: CartItem;
  product: Product;
  unitPrice: number;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function getProductDiscount(product: Product): number {
  if (typeof product.discountPercentage === "number") {
    return product.discountPercentage / 100;
  }

  if (typeof product.discountPercent === "number") {
    return product.discountPercent / 100;
  }

  if (typeof product.discount === "number") {
    return product.discount > 1 ? product.discount / 100 : product.discount;
  }

  if (typeof product.discount?.percentage === "number") {
    return product.discount.percentage / 100;
  }

  return 0;
}

function getProductUnitPrice(product: Product): number {
  const amountDiscount =
    product.discount && typeof product.discount === "object"
      ? (product.discount.amount ?? 0)
      : 0;
  const percentageDiscount = Math.max(
    0,
    Math.min(getProductDiscount(product), 1),
  );

  return Math.max(0, product.price * (1 - percentageDiscount) - amountDiscount);
}

function getCartRows(cartItems: CartItem[]): CartRow[] {
  return cartItems
    .map((item) => {
      const product = getProductById(item.id);

      if (!product || item.quantity < 1) {
        return null;
      }

      return {
        item,
        product,
        unitPrice: getProductUnitPrice(product),
      };
    })
    .filter((row): row is CartRow => row !== null);
}

function renderCartHero(): string {
  return `
    <section class="cart-hero" aria-labelledby="cart-title">
      <h1 class="cart-hero__title" id="cart-title">${CART_TITLE}</h1>
    </section>
  `;
}

function renderCartIcons(): string {
  return `
    <svg width="0" height="0" class="hidden" aria-hidden="true" focusable="false">
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 22" id="basket">
        <path d="M1 5H19" stroke="#B92770" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M17 5V19C17 19.5304 16.7893 20.0391 16.4142 20.4142C16.0391 20.7893 15.5304 21 15 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5M6 5V3C6 2.46957 6.21071 1.96086 6.58579 1.58579C6.96086 1.21071 7.46957 1 8 1H12C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V5" stroke="#B92770" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8 10V16" stroke="#B92770" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 10V16" stroke="#B92770" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
    </svg>
  `;
}

function renderQuantityControl(row: CartRow): string {
  return `
    <div class="cart-table__quantity" aria-label="Quantity for ${escapeHtml(row.product.name)}">
      <button class="cart-table__quantity-button" type="button" data-cart-action="decrease" data-product-id="${escapeHtml(row.item.id)}" aria-label="Decrease quantity">-</button>
      <span class="cart-table__quantity-value">${row.item.quantity}</span>
      <button class="cart-table__quantity-button" type="button" data-cart-action="increase" data-product-id="${escapeHtml(row.item.id)}" aria-label="Increase quantity">+</button>
    </div>
  `;
}

function renderCartRow(row: CartRow): string {
  const rowTotal = row.unitPrice * row.item.quantity;

  return `
    <tr class="cart-table__row">
      <td class="cart-table__cell cart-table__cell--image" data-label="Image">
        <img class="cart-table__image" src="${escapeHtml(row.product.imageUrl)}" alt="${escapeHtml(row.product.name)}" />
      </td>
      <td class="cart-table__cell cart-table__cell--name" data-label="Product Name">
        <span class="cart-table__product-name">${escapeHtml(row.product.name)}</span>
      </td>
      <td class="cart-table__cell" data-label="Price">${formatCurrency(row.unitPrice)}</td>
      <td class="cart-table__cell" data-label="Quantity">${renderQuantityControl(row)}</td>
      <td class="cart-table__cell" data-label="Total">${formatCurrency(rowTotal)}</td>
      <td class="cart-table__cell cart-table__cell--delete" data-label="Delete">
        <button class="cart-table__delete-button" type="button" data-cart-action="remove" data-product-id="${escapeHtml(row.item.id)}" aria-label="Remove ${escapeHtml(row.product.name)}">
          <svg aria-hidden="true" viewBox="0 0 20 22">
            <use href="#basket"></use>
          </svg>
        </button>
      </td>
    </tr>
  `;
}

function renderSummary(rows: CartRow[]): string {
  const subtotal = rows.reduce(
    (total, row) => total + row.unitPrice * row.item.quantity,
    0,
  );
  const discount =
    subtotal > ORDER_DISCOUNT_THRESHOLD ? subtotal * ORDER_DISCOUNT_RATE : 0;
  const total = subtotal - discount + SHIPPING_PRICE;

  return `
    <aside class="cart-summary" aria-label="Cart totals">
      <div class="cart-summary__line">
        <span>Sub Total</span>
        <strong>${formatCurrency(subtotal)}</strong>
      </div>
      ${
        discount > 0
          ? `
        <div class="cart-summary__line">
          <span>Discount</span>
          <strong>-${formatCurrency(discount)}</strong>
        </div>
      `
          : ""
      }
      <div class="cart-summary__line">
        <span>Shipping</span>
        <strong>${formatCurrency(SHIPPING_PRICE)}</strong>
      </div>
      <div class="cart-summary__line cart-summary__line--total">
        <span>Total</span>
        <strong>${formatCurrency(total)}</strong>
      </div>
      <button class="cart-summary__checkout" type="button" data-cart-action="checkout">Checkout</button>
    </aside>
  `;
}

function renderCartContent(message = ""): string {
  const rows = getCartRows(getCartItems());

  if (rows.length === 0) {
    return `
      ${renderCartHero()}
      ${renderCartIcons()}
      <section class="cart-page cart-page--empty">
        <div class="container">
          <p class="cart-page__message">${escapeHtml(message || EMPTY_CART_MESSAGE)}</p>
          <a class="cart-page__button" href="/html/catalog.html">Continue Shopping</a>
        </div>
      </section>
    `;
  }

  return `
    ${renderCartHero()}
    ${renderCartIcons()}
    <section class="cart-page">
      <div class="container cart-page__inner">
        ${message ? `<p class="cart-page__message">${escapeHtml(message)}</p>` : ""}
        <div class="cart-page__table-wrap">
          <table class="cart-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>${rows.map(renderCartRow).join("")}</tbody>
          </table>
        </div>
        <div class="cart-page__footer">
          <div class="cart-page__actions">
            <a class="cart-page__button" href="/html/catalog.html">Continue Shopping</a>
            <button class="cart-page__button" type="button" data-cart-action="clear">Clear Shopping Cart</button>
          </div>
          ${renderSummary(rows)}
        </div>
      </div>
    </section>
  `;
}

function renderCartPage(message = ""): void {
  const pageContentTarget =
    document.querySelector<HTMLElement>("#page-content");

  if (!pageContentTarget) {
    return;
  }

  pageContentTarget.innerHTML = renderCartContent(message);
  syncCartCounter();
}

function updateCartItem(productId: string, quantity: number): void {
  const cartItems = getCartItems()
    .map((item) => (item.id === productId ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);

  saveCartItems(cartItems);
  renderCartPage();
}

document.addEventListener("click", (event) => {
  const actionTarget = (
    event.target as HTMLElement | null
  )?.closest<HTMLElement>("[data-cart-action]");

  if (!actionTarget) {
    return;
  }

  const action = actionTarget.dataset.cartAction;
  const productId = actionTarget.dataset.productId;
  const currentItem = productId
    ? getCartItems().find((item) => item.id === productId)
    : null;

  if (action === "increase" && productId && currentItem) {
    updateCartItem(productId, currentItem.quantity + 1);
    return;
  }

  if (action === "decrease" && productId && currentItem) {
    updateCartItem(productId, currentItem.quantity - 1);
    return;
  }

  if (action === "remove" && productId) {
    saveCartItems(getCartItems().filter((item) => item.id !== productId));
    renderCartPage();
    return;
  }

  if (action === "clear") {
    saveCartItems([]);
    renderCartPage(EMPTY_CART_MESSAGE);
    return;
  }

  if (action === "checkout") {
    saveCartItems([]);
    renderCartPage(THANK_YOU_MESSAGE);
  }
});

renderCartPage();
