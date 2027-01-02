import localFont from "next/font/local";

// The stand-in fonts are in globals.css. The automatic ones are measured for thin text, so wide headlines made the page jump.
const body = localFont({ adjustFontFallback: false, src: "../fonts/inter-variable.woff2", weight: "100 900", display: "swap", variable: "--font-body" });
const heading = localFont({ adjustFontFallback: false, src: "../fonts/syne-variable.woff2", weight: "400 800", display: "swap", variable: "--font-heading" });

export const fontClasses = `${body.variable} ${heading.variable}`;
