"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Opens without JavaScript. With it, the menu also closes on Escape, on a click outside and when focus moves on. */
export function MenuPanel({ label, children }: { label: ReactNode; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = details.current!;
    const close = () => menu.removeAttribute("open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      close();
      menu.querySelector("summary")?.focus();
    };
    const onOutside = (event: Event) => {
      if (!menu.contains(event.target as Node)) close();
    };
    const onClick = (event: Event) => {
      if ((event.target as Element).closest("a")) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    menu.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      menu.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <details className="menu" ref={details}>
      <summary>{label}</summary>
      <div className="menu-panel">{children}</div>
    </details>
  );
}
