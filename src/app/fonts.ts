import { Anton, Archivo } from "next/font/google";

const display = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-display-face" });
const body = Archivo({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const fontVariables = `${display.variable} ${body.variable}`;
