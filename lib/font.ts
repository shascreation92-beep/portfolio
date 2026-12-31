import localFont from "next/font/local";

/** Small text: paragraphs, forms and tables. */
const body = localFont({ src: "../fonts/inter-variable.woff2", weight: "100 900", display: "swap", variable: "--font-body" });

/** Guka, or its free stand-in. scripts/fonts.mjs writes this file before each build. */
const heading = localFont({ src: "../fonts/active/slab.woff2", weight: "100 900", display: "swap", variable: "--font-heading" });

export const fontClasses = `${body.variable} ${heading.variable}`;
