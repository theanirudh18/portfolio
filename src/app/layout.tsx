import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import ClientBody from "./ClientBody";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Anirudh Singh | Software Developer",
  description: "Software Developer specializing in C++, Python, APIs, and Full-Stack Engineering.",
  authors: [{ name: "Anirudh Singh" }],
  keywords: ["Software Engineer", "Full-Stack", "Developer", "Python", "C++", "API", "Next.js"],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  minimumScale: 1,
  userScalable: true,
  themeColor: '#030014',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <ClientBody>
        <div className={`font-sans bg-[#030014] text-white antialiased ${inter.variable}`}>
          {children}
          <Toaster position="top-center" richColors closeButton />
        </div>
      </ClientBody>
    </html>
  );
}
