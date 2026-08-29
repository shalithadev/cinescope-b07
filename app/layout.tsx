import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import { geistMono, geistSans, inter } from "@/app/font";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    default: "CineScope Movie Database",
    template: "%s - CineScope Movie Database",
  },
  description:
    "CineScope Movie Database is a web application that allows users to search for movies, view details about them, and create watchlists. It provides an intuitive interface for movie enthusiasts to explore and manage their movie collections.",
};

// First Server Component in the app, used to wrap all pages and components. You can add global styles, metadata, etc. here.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        inter.className,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col relative">
        <NextTopLoader color="#1dd1a1" />
        {children}
      </body>
    </html>
  );
}
