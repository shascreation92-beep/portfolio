"use client";

import { useEffect } from "react";
import { startTools } from "@/lib/start-tools";

export function StartTools() {
  useEffect(startTools, []);
  return null;
}
