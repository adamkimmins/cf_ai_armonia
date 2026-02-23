(() => {
  // quick sanity flag you can check in DevTools: window.__modeToggleLoaded
  window.__modeToggleLoaded = true;

  const tabs = Array.from(document.querySelectorAll(".mode-tab"));
  const panels = Array.from(document.querySelectorAll(".mode-panel"));

  if (!tabs.length || !panels.length) {
    console.warn("Mode toggle: tabs or panels not found", {
      tabs: tabs.length,
      panels: panels.length,
    });
    return;
  }

  function setActive(targetId, pushHash = true) {
    document.body.dataset.mode = targetId;

    for (const t of tabs) {
      const active = t.dataset.target === targetId;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    }

    if (pushHash) history.replaceState(null, "", `#${targetId}`);
  }

  // initial selection: URL hash > body default > first tab
  const hashId = location.hash?.slice(1);
  const bodyDefault = document.body.dataset.mode;
  const valid = new Set(panels.map(p => p.id));

  const startId =
    (hashId && valid.has(hashId) && hashId) ||
    (bodyDefault && valid.has(bodyDefault) && bodyDefault) ||
    tabs[0].dataset.target;

  setActive(startId, false);

  tabs.forEach(btn => {
    btn.addEventListener("click", () => setActive(btn.dataset.target));
  });

  window.addEventListener("hashchange", () => {
    const id = location.hash?.slice(1);
    if (id && valid.has(id)) setActive(id, false);
  });
})();