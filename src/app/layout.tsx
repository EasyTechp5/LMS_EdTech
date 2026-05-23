import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InsureLearn Academy — Insurance LMS Platform",
  description:
    "Internationally recognized Learning Management System for life and general insurance professionals. CE-accredited courses, compliance training, and professional certifications.",
  keywords: [
    "insurance training",
    "LMS",
    "life insurance",
    "general insurance",
    "CE credits",
    "compliance training",
    "LOMA",
    "CII",
    "CPCU",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
