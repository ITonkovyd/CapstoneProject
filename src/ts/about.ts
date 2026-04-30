import { mountLayout } from "./shared";
import aboutHtml from "../html/about-content.html?raw";
import { renderPageHero } from "./components/page-hero";

const ABOUT_HERO_HTML = renderPageHero({
  titleId: "about-title",
  title: "About Us",
  text: "Duis vestibulum elit vel neque pharetra vulputate. Duis rutrum non risus in imperdiet.",
  imageUrl: "/images/about/banner-image.jpg",
});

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

  const heroTarget = pageContentTarget.querySelector<HTMLElement>(
    "[data-page-hero]",
  );

  if (heroTarget) {
    heroTarget.outerHTML = ABOUT_HERO_HTML;
  }
}

mountLayout();
mountAboutPage();
