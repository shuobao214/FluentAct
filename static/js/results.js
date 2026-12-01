(() => {
  const root = document.querySelector(".res-explorer");
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  function select(current) {
    for (const tab of tabs) {
      const active = tab === current;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
  }
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      const positions = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!(event.key in positions)) return;
      event.preventDefault();
      const next = tabs[positions[event.key]];
      select(next);
      next.focus();
    });
  }
  select(tabs[0]);
  root.classList.add("res-interactive");
})();
