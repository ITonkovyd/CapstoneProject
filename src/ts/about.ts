import { mountLayout } from "./shared";
import aboutHtml from "../html/about-content.html?raw";

function mountAboutPage(): void {
  if (document.body.dataset.page !== "about") {
    return;
  }

  const pageContentTarget =
    document.querySelector<HTMLElement>("#page-content");

  if (!pageContentTarget) {
    return;
  }

  pageContentTarget.innerHTML = aboutHtml;
}

mountLayout();
mountAboutPage();
