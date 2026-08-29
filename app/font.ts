// Next.js built in optimized font API to ensure consistent typography
import { Geist, Geist_Mono, Inter } from "next/font/google";

export const geistSans = Geist({
  //   weight: ["100", "200"],
  variable: "--font-geist-sans",
  subsets: ["latin"],
  //   style: "normal"
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  //   style: "italic"
});
