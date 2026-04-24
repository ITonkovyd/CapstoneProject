import { mountLayout } from "./shared";
import { renderProductDetails } from "./product/render";
import { mountProductSprite } from "./product/sprite";
import { setupProductInfoTabs } from "./product/tabs";

mountLayout();
mountProductSprite();
setupProductInfoTabs();
renderProductDetails();
document.body.classList.add("is-product-ready");
