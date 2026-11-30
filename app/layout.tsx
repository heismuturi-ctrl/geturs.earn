import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GETURS.EARN — Earn with purpose",
  description: "The GETURS.EARN member platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
