/** Filters a long list of links while the visitor types. Returns a function that stops it. */
export function startDirectory(): () => void {
  const stop = new AbortController();
  document.querySelectorAll<HTMLElement>("[data-directory]").forEach((root) => {
    const input = root.querySelector<HTMLInputElement>("input[type=search]");
    const status = root.querySelector<HTMLElement>("[role=status]");
    if (!input || !status) return;
    input.closest<HTMLElement>(".directory-filter")!.hidden = false;
    const items = [...root.querySelectorAll<HTMLElement>("[data-item]")].map((element) => ({ element, text: element.textContent!.toLowerCase() }));
    const groups = [...root.querySelectorAll<HTMLElement>("[data-group]")];
    const update = () => {
      const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      let found = 0;
      for (const { element, text } of items) {
        element.hidden = !words.every((word) => text.includes(word));
        if (!element.hidden) found++;
      }
      for (const group of groups) {
        group.hidden = !group.querySelector("[data-item]:not([hidden])");
        if (group instanceof HTMLDetailsElement) group.open = words.length > 0 && !group.hidden;
      }
      root.toggleAttribute("data-searching", words.length > 0);
      status.textContent = words.length === 0 ? "" : found === 0 ? status.dataset.none! : `${found} ${status.dataset.found}`;
    };
    // One card is open at a time, so its list always sits right under it.
    for (const group of groups) {
      if (!(group instanceof HTMLDetailsElement)) continue;
      const card = group.querySelector("summary")!;
      card.addEventListener(
        "click",
        () => {
          if (group.open) return;
          const before = card.getBoundingClientRect().top;
          for (const other of groups) if (other instanceof HTMLDetailsElement && other !== group) other.open = false;
          // Closing a list above would move the page under the visitor's finger.
          scrollBy({ top: card.getBoundingClientRect().top - before, behavior: "instant" });
        },
        { signal: stop.signal },
      );
    }
    input.addEventListener("input", update, { signal: stop.signal });
    if (input.value) update();
  });
  return () => stop.abort();
}
