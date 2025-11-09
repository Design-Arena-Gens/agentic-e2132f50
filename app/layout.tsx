import type { Metadata } from "next";
import { Special_Elite } from "next/font/google";
import "./globals.css";

const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Whispers with The Raven",
  description:
    "An emotionally perceptive deep-dive into Edgar Allan Poe's The Raven, delivered in stark black and white."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={specialElite.className}>{children}</body>
    </html>
  );
}
