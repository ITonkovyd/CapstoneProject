import "../scss/main.scss";
import brandCaseImageUrl from "../assets/icons/brand-case-image.png";
import homeHtml from "../html/home.html?raw";
import footerHtml from "../partials/footer.html?raw";
import headerHtml from "../partials/header.html?raw";
import modalHtml from "../partials/modal.html?raw";
import {
  addProductToCart,
  getProductDetailsUrl,
  syncCartCounter,
} from "./helpers/shop";
import { validateEmail } from "./helpers/validations";

export function mountLayout(): void {
  document.documentElement.lang = "en";

  const normalizePath = (path: string): string => {
    if (!path || path === "/") {
      return "/";
    }

    return path.endsWith("/") ? path.slice(0, -1) : path;
  };

  const headerTarget = document.querySelector<HTMLElement>("#site-header");
  if (headerTarget) {
    headerTarget.innerHTML = headerHtml + modalHtml;
    syncCartCounter();

    const headerBrandLogo = headerTarget.querySelector<HTMLImageElement>(
      ".header__logo__image",
    );
    const burgerButton =
      headerTarget.querySelector<HTMLButtonElement>(".header__burger");
    const mobileMenu = headerTarget.querySelector<HTMLElement>(".mobile-menu");
    const mobileMenuLinks =
      headerTarget.querySelectorAll<HTMLAnchorElement>(".mobile-menu a");
    const loginOpenButton =
      headerTarget.querySelector<HTMLButtonElement>("[data-login-open]");
    const loginModal =
      headerTarget.querySelector<HTMLElement>("[data-login-modal]");
    const loginCloseButtons =
      headerTarget.querySelectorAll<HTMLElement>("[data-login-close]");

    if (headerBrandLogo) {
      headerBrandLogo.src = brandCaseImageUrl;
    }

    if (burgerButton && mobileMenu) {
      const toggleMenu = (): void => {
        const isOpen = burgerButton.getAttribute("aria-expanded") === "true";

        burgerButton.setAttribute("aria-expanded", String(!isOpen));
        burgerButton.setAttribute(
          "aria-label",
          isOpen ? "Open navigation menu" : "Close navigation menu",
        );
        mobileMenu.hidden = isOpen;
        mobileMenu.classList.toggle("is-open", !isOpen);
      };

      burgerButton.addEventListener("click", toggleMenu);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !mobileMenu.hidden) {
          toggleMenu();
        }
      });

      mobileMenuLinks.forEach((link) => {
        link.addEventListener("click", () => {
          if (!mobileMenu.hidden) {
            toggleMenu();
          }
        });
      });
    }

    if (loginOpenButton && loginModal) {
      const toggleModal = (): void => {
        const isHidden = loginModal.hidden === true;

        loginModal.hidden = !isHidden;
        document.body.classList.toggle("modal-open", isHidden);
        loginOpenButton.setAttribute("aria-expanded", String(isHidden));
      };

      loginOpenButton.addEventListener("click", toggleModal);

      loginCloseButtons.forEach((button) => {
        button.addEventListener("click", () => {
          if (!loginModal.hidden) {
            toggleModal();
          }
        });
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !loginModal.hidden) {
          toggleModal();
        }
      });
    }
  }

  const currentPath = normalizePath(window.location.pathname);
  const currentPage = document.body.dataset.page;
  const activeLinks = document.querySelectorAll<HTMLAnchorElement>(
    ".site-nav a, .mobile-menu a",
  );

  activeLinks.forEach((link) => {
    const href = link.getAttribute("href");

    if (!href) {
      return;
    }

    const normalizedHref = normalizePath(href);
    const isHomeLink = normalizedHref === "/" && currentPath === "/index.html";
    const isActive = normalizedHref === currentPath || isHomeLink;

    if (isActive) {
      link.setAttribute("aria-current", "page");
      link.classList.add("is-active");
    }
  });

  const pageContentTarget =
    document.querySelector<HTMLElement>("#page-content");

  if (pageContentTarget && currentPage === "home") {
    pageContentTarget.innerHTML = homeHtml;
  }


  const modalForm = document.querySelector<HTMLFormElement>(".modal__form");

  if (modalForm) {
    const emailInput = modalForm.querySelector<HTMLInputElement>("#email");
    const passwordInput =
      modalForm.querySelector<HTMLInputElement>("#password");
    const passwordToggle = modalForm.querySelector<HTMLButtonElement>(
      ".modal__password-toggle",
    );
    const emailError = modalForm.querySelector<HTMLElement>("#email-error");
    const passwordError =
      modalForm.querySelector<HTMLElement>("#password-error");

    const setFieldError = (
      input: HTMLInputElement,
      errorElement: HTMLElement | null,
      message: string,
    ): void => {
      input.setAttribute("aria-invalid", String(Boolean(message)));

      if (errorElement) {
        errorElement.textContent = message;
      }
    };

    const validateEmailField = (): boolean => {
      if (!emailInput) {
        return true;
      }

      const emailValue = emailInput.value.trim();

      if (!emailValue) {
        setFieldError(emailInput, emailError, "Email is required.");
        return false;
      }

      if (!validateEmail(emailValue)) {
        setFieldError(
          emailInput,
          emailError,
          "Please enter a valid email address.",
        );
        return false;
      }

      setFieldError(emailInput, emailError, "");
      return true;
    };

    const validatePasswordField = (): boolean => {
      if (!passwordInput) {
        return true;
      }

      if (!passwordInput.value.trim()) {
        setFieldError(passwordInput, passwordError, "Password is required.");
        return false;
      }

      setFieldError(passwordInput, passwordError, "");
      return true;
    };

    emailInput?.addEventListener("blur", validateEmailField);
    emailInput?.addEventListener("input", () => {
      if (emailInput.getAttribute("aria-invalid") === "true") {
        validateEmailField();
      }
    });

    passwordInput?.addEventListener("blur", validatePasswordField);
    passwordInput?.addEventListener("input", () => {
      if (passwordInput.getAttribute("aria-invalid") === "true") {
        validatePasswordField();
      }
    });

    passwordToggle?.addEventListener("click", () => {
      if (!passwordInput) {
        return;
      }

      const isPasswordVisible = passwordInput.type === "text";

      passwordInput.type = isPasswordVisible ? "password" : "text";
      passwordToggle.setAttribute("aria-pressed", String(!isPasswordVisible));
      passwordToggle.setAttribute(
        "aria-label",
        isPasswordVisible ? "Show password" : "Hide password",
      );
    });

    modalForm.addEventListener("submit", (event) => {
      const isEmailValid = validateEmailField();
      const isPasswordValid = validatePasswordField();

      if (!isEmailValid || !isPasswordValid) {
        event.preventDefault();
      }
    });
  }

  const footerTarget = document.querySelector<HTMLElement>("#site-footer");

  if (footerTarget) {
    footerTarget.innerHTML = footerHtml;

    const currentYearTarget =
      footerTarget.querySelector<HTMLElement>("[data-current-year]");

    if (currentYearTarget) {
      currentYearTarget.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;

    if (!target) {
      return;
    }

    const productActionButton = target.closest<HTMLElement>("[data-product-action]");

    if (productActionButton) {
      event.stopPropagation();

      const productId = productActionButton.dataset.productId;
      const productAction = productActionButton.dataset.productAction;

      if (!productId) {
        return;
      }

      if (productAction === "add-to-cart") {
        addProductToCart(productId);
        syncCartCounter();
        return;
      }

      if (productAction === "view-product") {
        window.location.href = getProductDetailsUrl(productId);
      }

      return;
    }

    const productLinkCard = target.closest<HTMLElement>("[data-product-link]");

    if (!productLinkCard) {
      return;
    }

    const productId = productLinkCard.dataset.productId;

    if (!productId) {
      return;
    }

    window.location.href = getProductDetailsUrl(productId);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    const target = event.target as HTMLElement | null;

    if (
      target?.closest(
        "button, a, input, select, textarea, [data-product-action]",
      )
    ) {
      return;
    }

    const productLinkCard = target?.closest<HTMLElement>("[data-product-link]");

    if (!productLinkCard) {
      return;
    }

    event.preventDefault();

    const productId = productLinkCard.dataset.productId;

    if (!productId) {
      return;
    }

    window.location.href = getProductDetailsUrl(productId);
  });
}
