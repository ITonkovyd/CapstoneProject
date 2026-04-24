export function setupProductInfoTabs(): void {
  const productInfoTarget =
    document.querySelector<HTMLElement>("[data-product-info]");

  if (!productInfoTarget) {
    return;
  }

  const tabButtons = Array.from(
    productInfoTarget.querySelectorAll<HTMLButtonElement>(
      "[data-product-info-tab]",
    ),
  );
  const panels = Array.from(
    productInfoTarget.querySelectorAll<HTMLElement>(
      "[data-product-info-panel]",
    ),
  );

  if (!tabButtons.length || !panels.length) {
    return;
  }

  const focusTab = (index: number): void => {
    const targetTab = tabButtons[index];

    if (!targetTab) {
      return;
    }

    targetTab.focus();
  };

  const activateTab = (tabName: string): void => {
    tabButtons.forEach((button) => {
      const isActive = button.dataset.productInfoTab === tabName;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.productInfoPanel !== tabName;
    });
  };

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tabName = button.dataset.productInfoTab;

      if (!tabName) {
        return;
      }

      activateTab(tabName);
    });

    button.addEventListener("keydown", (event) => {
      const currentIndex = tabButtons.indexOf(button);

      if (currentIndex === -1) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        const nextIndex = (currentIndex + 1) % tabButtons.length;
        const nextTab = tabButtons[nextIndex];

        if (!nextTab?.dataset.productInfoTab) {
          return;
        }

        activateTab(nextTab.dataset.productInfoTab);
        focusTab(nextIndex);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        const previousIndex =
          (currentIndex - 1 + tabButtons.length) % tabButtons.length;
        const previousTab = tabButtons[previousIndex];

        if (!previousTab?.dataset.productInfoTab) {
          return;
        }

        activateTab(previousTab.dataset.productInfoTab);
        focusTab(previousIndex);
      }

      if (event.key === "Home") {
        event.preventDefault();
        const firstTab = tabButtons[0];

        if (!firstTab?.dataset.productInfoTab) {
          return;
        }

        activateTab(firstTab.dataset.productInfoTab);
        focusTab(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        const lastIndex = tabButtons.length - 1;
        const lastTab = tabButtons[lastIndex];

        if (!lastTab?.dataset.productInfoTab) {
          return;
        }

        activateTab(lastTab.dataset.productInfoTab);
        focusTab(lastIndex);
      }
    });
  });

  const activeTab =
    tabButtons.find((button) => button.classList.contains("is-active")) ??
    tabButtons[0];

  if (activeTab?.dataset.productInfoTab) {
    activateTab(activeTab.dataset.productInfoTab);
  }
}
