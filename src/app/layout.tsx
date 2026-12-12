import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIU Journey | Your university story",
  description: "An interactive, kawaii-inspired 2D student journey prototype for AIU.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
