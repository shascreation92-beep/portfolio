"use client";

import { useEffect } from "react";
import { startDirectory } from "@/lib/directory";

export function StartDirectory() {
  useEffect(startDirectory, []);
  return null;
}
