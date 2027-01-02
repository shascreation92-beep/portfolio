"use client";

import { useEffect, useState } from "react";
import type { Ui } from "@/content/en/ui";

const storageKey = "analytics-choice";
type Choice = "accepted" | "declined";

function loadAnalytics(id: string) {
  if (document.getElementById("analytics")) return;
  const script = document.createElement("script");
  script.id = "analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
  const queue = window as unknown as { dataLayer: unknown[] };
  queue.dataLayer = queue.dataLayer || [];
  // Google's script reads the arguments object itself, so this cannot be an array.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    queue.dataLayer.push(arguments);
  };
  gtag("js", new Date());
  gtag("config", id);
}

function readChoice(): Choice | null {
  try {
    return localStorage.getItem(storageKey) as Choice | null;
  } catch {
    return null;
  }
}

/** Rendered only when an analytics ID is set. Nothing loads before the visitor accepts. */
export function Consent({ id, text, reopen }: { id: string; text: Ui["cookies"]; reopen: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === "accepted") loadAnalytics(id);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved choice exists only in the browser
    if (!choice) setOpen(true);
  }, [id]);

  function choose(choice: Choice) {
    const before = readChoice();
    try {
      localStorage.setItem(storageKey, choice);
    } catch {
      // Storage is blocked. The choice then lasts for this page only.
    }
    setOpen(false);
    if (choice === "accepted") loadAnalytics(id);
    // A loaded script cannot be unloaded, so start again without it.
    else if (before === "accepted") location.reload();
  }

  return (
    <>
      <button type="button" className="text-button" onClick={() => setOpen(true)}>
        {reopen}
      </button>
      {open && (
        <div className="cookies" role="region" aria-label={text.title}>
          <p>
            <strong>{text.title}</strong> {text.text}
          </p>
          <div className="row">
            <button type="button" className="button" onClick={() => choose("accepted")}>
              {text.accept}
            </button>
            <button type="button" className="button" onClick={() => choose("declined")}>
              {text.decline}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
