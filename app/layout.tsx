import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AjarAI — Generator Perangkat Ajar",
  description: "Workspace AI untuk membuat perangkat ajar terintegrasi."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}