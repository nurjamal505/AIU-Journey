import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIU Journey | Student Progress",
  description: "An interactive 3D student journey prototype for Ala-Too International University.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
