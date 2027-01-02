const rise = 24;
const gap = 120;
const easing = "cubic-bezier(0.2, 0.7, 0.2, 1)";

const moveIn = (element: Element, duration: number, delay: number) =>
  element.animate(
    [
      { opacity: 0, transform: `translateY(${rise}px)` },
      { opacity: 1, transform: "none" },
    ],
    { duration, delay, easing, fill: "backwards" },
  );

/** Wraps each line of a heading in its own block, and returns a function that puts the original back. */
function splitLines(heading: HTMLElement): { lines: HTMLElement[]; restore: () => void } {
  const original = [...heading.childNodes];
  const lines: HTMLElement[] = [];
  let top = -Infinity;
  for (const node of original) {
    const text = node.firstChild ?? node;
    for (const word of (text.textContent ?? "").matchAll(/\S+\s*/g)) {
      const range = document.createRange();
      range.setStart(text, word.index);
      range.setEnd(text, word.index + word[0].trimEnd().length);
      const box = range.getBoundingClientRect();
      if (lines.length === 0 || box.top > top + box.height / 2) {
        const line = document.createElement("span");
        line.className = "line";
        lines.push(line);
        top = box.top;
      }
      const line = lines.at(-1)!;
      if (node instanceof HTMLElement) {
        // Words of the gradient phrase stay together, so the color runs across them.
        const last = line.lastChild;
        const part = last instanceof HTMLElement ? last : line.appendChild(node.cloneNode() as HTMLElement);
        part.append(word[0]);
      } else {
        line.append(word[0]);
      }
    }
  }
  heading.replaceChildren(...lines);
  return { lines, restore: () => heading.replaceChildren(...original) };
}

/**
 * Cards and section headings below the first screen rise into place once, when they scroll into view.
 * Nothing is hidden without JavaScript or for people who asked for less motion.
 */
export function startReveal(): () => void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const waiting = [...document.querySelectorAll<HTMLElement>(".blocks h2, .form-band h2, .cards > li, .topic-card")].filter(
    (element) => element.getBoundingClientRect().top > innerHeight,
  );
  const show = (element: HTMLElement) => {
    element.style.opacity = "";
    observer.unobserve(element);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      let card = 0;
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        // Already scrolled past, for example after a jump to a section: show it without motion.
        if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) continue;
        show(element);
        if (!entry.isIntersecting) continue;
        if (element.tagName === "H2") {
          const { lines, restore } = splitLines(element);
          const moves = lines.map((line, index) => moveIn(line, 600, index * gap));
          Promise.allSettled(moves.map((move) => move.finished)).then(restore);
        } else {
          moveIn(element, 500, card++ * gap);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const element of waiting) {
    element.style.opacity = "0";
    observer.observe(element);
  }
  const showAll = () => waiting.forEach(show);
  addEventListener("beforeprint", showAll);
  return () => {
    removeEventListener("beforeprint", showAll);
    observer.disconnect();
    showAll();
  };
}
