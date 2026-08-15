import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import styles from "./layout.module.css";

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Atelier — Jasa Desain Interior",
  description:
    "Layanan desain interior untuk hunian dan ruang komersial, dari konsultasi hingga eksekusi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#main-content" className={styles.skipLink}>
          Lewati ke konten utama
        </a>
        <Header />
        <main id="main-content" className={styles.content}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
