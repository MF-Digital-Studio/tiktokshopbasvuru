import { Figtree } from "next/font/google";

const body = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const fontVariables = body.variable;
