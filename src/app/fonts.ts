import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-display-face" });
const body = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const label = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], variable: "--font-label" });

export const fontVariables = `${display.variable} ${body.variable} ${label.variable}`;
