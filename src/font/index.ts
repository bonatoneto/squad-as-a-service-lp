import { Sora, Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "500", "600", "700"],
});

export const blaakBlack = localFont({
  src: [
    {
      path: "../font/BlaakBlack.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../font/BlaakBlack.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-blaakBlack",
});
