import type { Metadata } from "next";
import "./globals.css";
import { CelebrationWrapper } from "@/components/ui/CelebrationWrapper";

export const metadata: Metadata = {
  title: "AU Property Learner",
  description: "Master Australian property investment through interactive challenges",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground font-sans">
        <CelebrationWrapper>{children}</CelebrationWrapper>
      </body>
    </html>
  );
}
