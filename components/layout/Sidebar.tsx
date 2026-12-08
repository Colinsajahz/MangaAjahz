import type { Metadata } from "next";
// import "./globals.css";

export const metadata: Metadata = {
  title: "MangaVerse | Read Manga & Manhwa",
  description:
    "Discover, explore and read your favorite manga and manhwa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}