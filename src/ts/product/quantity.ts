export function setupQuantityControls(
  quantityValueTarget: HTMLElement,
  quantityDecreaseButton: HTMLButtonElement,
  quantityIncreaseButton: HTMLButtonElement,
): () => number {
  let quantity = 1;

  const renderQuantity = (): void => {
    quantityValueTarget.textContent = String(quantity);
  };

  quantityDecreaseButton.addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    renderQuantity();
  });

  quantityIncreaseButton.addEventListener("click", () => {
    quantity += 1;
    renderQuantity();
  });

  renderQuantity();

  return () => quantity;
}
