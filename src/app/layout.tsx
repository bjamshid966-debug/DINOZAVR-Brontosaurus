import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brontosaurus — Momaqaldiroq kaltakesak",
  description:
    "Yura davrining ulkan sauropodi — Brontosaurus haqida ilmiy-badiiy sayohat: o'lchamlari, nasli, yashash makoni va nomlanish siri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="h-full">
      <body className="min-h-full bg-night text-bone">{children}</body>
    </html>
  );
}
