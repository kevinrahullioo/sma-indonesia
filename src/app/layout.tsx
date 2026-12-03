import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "SMA Indonesia | Sekolah Unggul dan Berprestasi",
  description:
    "Website resmi SMA Indonesia. Sekolah unggul, berkarakter, dan berprestasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense fallback={null}>
      <html lang="id">
        <body>{children}</body>
      </html>
    </Suspense>
  );
}
