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
