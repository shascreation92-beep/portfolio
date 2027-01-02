"use client";

import { useEffect } from "react";
import { startReveal } from "@/lib/reveal";

export function Reveal() {
  useEffect(startReveal, []);
  return null;
}
