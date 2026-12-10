// The index: "Open all" opens every part and group, and a link to a part opens it.
(() => {
  const all = [...document.querySelectorAll(".series-index details")];
  const button = document.querySelector("[data-index-toggle-all]");
  const sync = () => {
    const open = all.every(d => d.open);
    button.textContent = open ? "Close all" : "Open all";
  };
  button.addEventListener("click", () => {
    const open = !all.every(d => d.open);
    // Closing closes the parts only, so a part opened again still shows its essays.
    all.forEach(d => { if (open || d.matches(".index-part-toggle")) d.open = open; });
    sync();
  });
  all.forEach(d => d.addEventListener("toggle", sync));
  // Each essay's own full title sits beneath its short line, shown when asked for (and always, without this script).
  const index = document.querySelector(".series-index");
  const titles = document.querySelector("[data-index-titles]");
  const showTitles = show => {
    index.classList.toggle("titles-hidden", !show);
    titles.setAttribute("aria-pressed", String(show));
    titles.textContent = show ? "Hide full titles" : "Show full titles";
  };
  titles.hidden = false;
  titles.addEventListener("click", () => {
    const show = index.classList.contains("titles-hidden");
    showTitles(show);
    // With every part closed there would be nothing to see.
    if (show && !all.some(d => d.matches(".index-part-toggle[open]"))) button.click();
  });
  showTitles(false);
  const reveal = () => {
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    for (let d = target && target.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
  };
  addEventListener("hashchange", reveal);
  reveal();
  sync();
})();
