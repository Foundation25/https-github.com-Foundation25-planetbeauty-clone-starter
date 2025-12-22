import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Planet Beauty Clone",
  description: "Full-stack e-commerce and salon booking platform",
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
