import { Nunito, Reggae_One } from "next/font/google";
import localFont from "next/font/local";

export const japanRamen = localFont({
  src: "../../public/fonts/japan-ramen/JAPAN RAMEN.otf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-heading",
});

export const yujiBoku = localFont({
  src: "../../public/fonts/yuji-boku/YujiBoku-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-yuji",
});

export const orewa = localFont({
  src: "../../public/fonts/orewa/OREWA-PersonalUse.otf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-orewa",
});

export const kogama = localFont({
  src: "../../public/fonts/kogama/KOGAMA-PersonalUse.otf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-kogama",
});

export const norwester = localFont({
  src: "../../public/fonts/norwester/norwester.otf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-norwester",
});

export const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  variable: "--font-nunito",
});

export const reggaeOne = Reggae_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-reggae-one",
});
