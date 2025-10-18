import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Muhammad Razeen Bari - AI Journey Portfolio",
  description: "Interactive timeline showcasing the evolution of an AI engineer from Jr. ML Engineer to AI Specialist",
  keywords: ["AI Engineer", "Machine Learning", "Portfolio", "Timeline", "Neural Network"],
  authors: [{ name: "Muhammad Razeen Bari" }],
  openGraph: {
    title: "Muhammad Razeen Bari - AI Journey Portfolio",
    description: "Interactive timeline showcasing the evolution of an AI engineer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${ibmPlexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
