import type { Metadata } from "next";
import { Geist, Geist_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yugansh Kanoje — Portfolio",
  description:
    "Exploring the Physics of Planets, Particles, and Intelligence — research, publications, and projects by Yugansh Kanoje.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Yugansh Kanoje — Portfolio",
    description:
      "Research, publications, and projects exploring planetary AI and robotics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable} antialiased relative`}>
        <Header />
        <main className="container-page relative mt-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
