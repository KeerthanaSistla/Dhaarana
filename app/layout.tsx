
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhaarana Fashion Studio | Custom Outfits",
  description:
    "Custom traditional and Indo-Western outfits for infants, men and women. Designed in India and delivered worldwide.",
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
