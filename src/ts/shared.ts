import '../scss/main.scss';
import footerHtml from '../partials/footer.html?raw';
import headerHtml from '../partials/header.html?raw';

export function mountLayout(): void {
  const headerTarget = document.querySelector<HTMLElement>('#site-header');
  const footerTarget = document.querySelector<HTMLElement>('#site-footer');

  if (headerTarget) {
    headerTarget.innerHTML = headerHtml;
  }

  if (footerTarget) {
    footerTarget.innerHTML = footerHtml;
  }

  const currentPath = window.location.pathname;
  const activeLink = document.querySelector<HTMLAnchorElement>(
    `.site-nav a[href="${currentPath}"]`,
  );

  activeLink?.setAttribute('aria-current', 'page');
  document.documentElement.lang = 'en';
}
