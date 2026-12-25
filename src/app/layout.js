import { Geist, Geist_Mono } from "next/font/google";
import { japanRamen, reggaeOne } from "./fonts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Electrothon 9.0 | NITH",
  description:
    "Beyond the gates of the forgotten shrine, a new chapter of Electrothon begins. Electrothon 9.0: Kintsugi of Paragons, the annual hackathon by SPEC at NIT Hamirpur.",
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/favicon-spec.png`,
  },
  keywords: [
    "Electrothon",
    "Electrothon 9.0",
    "Hackathon",
    "Kintsugi of Paragons",
    "SPEC NITH",
    "SPEC",
    "NIT Hamirpur Hackathon",
    "Coding",
    "Innovation",
    "Student Run Hackathon",
  ],
  authors: [{ name: "Team SPEC" }],
  openGraph: {
    title: "Electrothon 9.0 | Kintsugi of Paragons",
    description:
      "Beyond the gates of the forgotten shrine, a new chapter of Electrothon begins. Electrothon 9.0: Kintsugi of Paragons, the annual hackathon by SPEC at NIT Hamirpur.",
    url: "https://electrothon.nith.ac.in/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Electrothon 9.0 | NITH",
    description:
      "Beyond the gates of the forgotten shrine, a new chapter of Electrothon begins. Electrothon 9.0: Kintsugi of Paragons, the annual hackathon by SPEC at NIT Hamirpur.",
  },
  appleWebApp: {
    capable: true,
    title: "Electrothon 9.0",
  },
  metadataBase: new URL("https://electrothon.nith.ac.in/"),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${japanRamen.variable} ${reggaeOne.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
