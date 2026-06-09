import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Onyango Franklin Okoth | Backend Developer & Cloud Engineer",
  description: "Portfolio of Onyango Franklin Okoth - Backend Developer, Full-Stack Developer, Cloud Engineer, and AWS Certified Cloud Practitioner. Founder of OFO TECH specializing in scalable software solutions.",
  keywords: ["Backend Developer", "Full-Stack Developer", "Cloud Engineer", "AWS", "C#", ".NET", "SQL Server", "Nairobi", "Kenya"],
  authors: [{ name: "Onyango Franklin Okoth" }],
  openGraph: {
    title: "Onyango Franklin Okoth | Backend Developer & Cloud Engineer",
    description: "AWS Certified Cloud Practitioner and Founder of OFO TECH",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
