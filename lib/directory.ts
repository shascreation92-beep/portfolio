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
      status.textContent = words.length === 0 ? "" : found === 0 ? status.dataset.none! : `${found} ${status.dataset.found}`;
    };
    input.addEventListener("input", update, { signal: stop.signal });
    if (input.value) update();
  });
  return () => stop.abort();
}
