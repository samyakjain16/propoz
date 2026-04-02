import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AU Property Pathfinder | Learn by Challenge",
  description: "Gamified property investing scenarios with real 2026 rules.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
