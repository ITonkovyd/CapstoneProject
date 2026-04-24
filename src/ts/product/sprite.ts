import productSpriteHtml from "../../partials/product-sprite.html?raw";

export function mountProductSprite(): void {
  if (document.getElementById("arrow")) {
    return;
  }

  document.body.insertAdjacentHTML("afterbegin", productSpriteHtml);
}
