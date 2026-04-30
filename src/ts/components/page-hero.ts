import { escapeAttribute, escapeHtml } from "../helpers/format";

type PageHeroOptions = {
  title: string;
  text: string;
  imageUrl: string;
  titleId?: string;
};

export function renderPageHero({
  title,
  text,
  imageUrl,
  titleId = "page-title",
}: PageHeroOptions): string {
  const safeTitleId = escapeAttribute(titleId);

  return `
    <section
      class="page-hero"
      aria-labelledby="${safeTitleId}"
      style="--page-hero-image: url('${escapeAttribute(imageUrl)}')"
    >
      <div class="page-hero__overlay">
        <h1 class="page-hero__title" id="${safeTitleId}">${escapeHtml(title)}</h1>
        <p class="page-hero__text">${escapeHtml(text)}</p>
      </div>
    </section>
  `;
}
