export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function splitDescriptionIntoParagraphs(description?: string): string[] {
  if (!description) {
    return [];
  }

  return description
    .split(/(?<=\.)\s+/)
    .reduce<string[]>((paragraphs, sentence, index) => {
      const paragraphIndex = Math.floor(index / 2);

      if (!paragraphs[paragraphIndex]) {
        paragraphs[paragraphIndex] = sentence;
      } else {
        paragraphs[paragraphIndex] += ` ${sentence}`;
      }

      return paragraphs;
    }, [])
    .map((paragraph) => paragraph.trim());
}

export function formatProductDescription(description?: string): string {
  return splitDescriptionIntoParagraphs(description)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

export function formatReviewCountLabel(reviewCount: number): string {
  return `(${reviewCount} Client${reviewCount === 1 ? "" : "s"} Review${reviewCount === 1 ? "" : "s"})`;
}

export function renderStaticRatingStars(rating: number): string {
  return Array.from({ length: 5 }, (_, index) => {
    const isFilled = index < rating;

    return `<span class="${isFilled ? "is-filled" : ""}" aria-hidden="true">&#9733;</span>`;
  }).join("");
}
