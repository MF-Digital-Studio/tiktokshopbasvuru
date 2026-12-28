import { Manrope, Unbounded } from "next/font/google";

const display = Unbounded({ subsets: ["latin", "latin-ext"], variable: "--font-display-face" });
const body = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const fontVariables = `${display.variable} ${body.variable}`;
