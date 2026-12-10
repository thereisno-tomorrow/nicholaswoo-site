(() => {
  const key = "agent-market-reading-theme";
  const root = document.documentElement;
  let theme = "dark";
  try {
    if (localStorage.getItem(key) === "light") theme = "light";
  } catch {
    // The reader can switch themes for this page when storage is unavailable.
  }
  root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");

    function syncButton() {
      const dark = root.dataset.theme === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }

    syncButton();
    button.hidden = false;
    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      syncButton();
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // The new theme is already active for this page.
      }
    });
  });
})();
