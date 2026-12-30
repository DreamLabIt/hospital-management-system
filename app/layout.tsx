import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--body" });
const head = Manrope({ subsets: ["latin"], variable: "--head" });

export const metadata = {
  title: "DreamLab Hospital",
  description: "Complete care for every stage of life",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`}>
      <body>{children}</body>
    </html>
  );
}
