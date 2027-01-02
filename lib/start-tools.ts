import { isFieldShown, type ToolValues } from "./tool-form.ts";
import { toolSpec } from "./tool-specs.ts";

/** Runs the calculators and generators on a page that is already drawn. Returns a function that stops it. */
export function startTools(): () => void {
  const stop = new AbortController();
  const { signal } = stop;

  document.querySelectorAll<HTMLFormElement>("form[data-tool]").forEach((form) => {
    const spec = toolSpec(form.dataset.tool!);
    const part = <T extends HTMLElement>(name: string) => form.querySelector<T>(`[data-part="${name}"]`)!;
    const control = (id: string) => form.elements.namedItem(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    const fill = (list: HTMLElement, items: HTMLElement[]) => {
      list.replaceChildren(...items);
      list.hidden = items.length === 0;
    };
    const element = (tag: string, text: string) => Object.assign(document.createElement(tag), { textContent: text });

    const update = () => {
      const values: ToolValues = {};
      for (const { id, type } of spec.fields) values[id] = type === "check" ? ((control(id) as HTMLInputElement).checked ? "yes" : "") : control(id).value.trim();
      for (const field of spec.fields) control(field.id).closest<HTMLElement>(".field")!.hidden = !isFieldShown(field, values);

      const { error, main, rows = [], notes = [], output } = spec.run(values);
      const errorText = part("error");
      errorText.textContent = error ?? "";
      errorText.hidden = !error;
      const mainBox = part("main");
      mainBox.hidden = !main;
      if (main) mainBox.replaceChildren(element("span", main[0]), element("strong", main[1]));
      fill(
        part("rows"),
        rows.map((row) => {
          const line = document.createElement("div");
          line.append(element("dt", row[0]), element("dd", row[1]));
          return line;
        }),
      );
      fill(part("notes"), notes.map((note) => element("li", note)));
      const code = part("code");
      code.hidden = output === undefined;
      part("output").textContent = output ?? "";
    };

    form.addEventListener("input", update, { signal });
    form.addEventListener("submit", (event) => event.preventDefault(), { signal });
    const copy = part<HTMLButtonElement>("copy");
    copy.addEventListener(
      "click",
      async () => {
        const output = part("output");
        const status = part("copied");
        try {
          await navigator.clipboard.writeText(output.textContent ?? "");
          status.textContent = status.dataset.done!;
        } catch {
          // Without permission to copy, select the text so the visitor can copy it.
          getSelection()?.selectAllChildren(output);
          status.textContent = status.dataset.failed!;
        }
      },
      { signal },
    );
    update();
  });
  return () => stop.abort();
}
