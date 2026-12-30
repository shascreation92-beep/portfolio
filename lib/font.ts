import localFont from "next/font/local";

const body = localFont({ src: "../fonts/inter-variable.woff2", weight: "100 900", display: "swap", variable: "--font-body" });
const heading = localFont({ src: "../fonts/syne-variable.woff2", weight: "400 800", display: "swap", variable: "--font-heading" });

export const fontClasses = `${body.variable} ${heading.variable}`;
