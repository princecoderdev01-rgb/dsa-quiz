import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "DSA Arena — Train your pattern recognition",
  description: "Read code, recognize DSA patterns, identify problems and debug mistakes."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}