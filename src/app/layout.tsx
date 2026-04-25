import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/src/components/AnnouncementBar";
import CustomCursor from "@/src/components/CustomCursor";
import Footer from "@/src/components/Footer";
import LenisProvider from "@/src/components/LenisProvider";
import LoadingScreen from "@/src/components/LoadingScreen";
import Navbar from "@/src/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const siteTitle = "TESSERACT — Where Real Transformation Happens";
const siteDescription =
  "TESSERACT by ReSamskar is a premium student mentorship ecosystem for universities and learners in India, built for clarity, confidence, career readiness, and real transformation.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  applicationName: "TESSERACT",
  keywords: [
    "TESSERACT",
    "ReSamskar",
    "student mentorship India",
    "university mentorship",
    "placement training",
    "career transformation",
  ],
  authors: [{ name: "ReSamskar" }],
  creator: "ReSamskar",
  publisher: "ReSamskar",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "TESSERACT by ReSamskar",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${spaceGrotesk.variable} h-full`}>
      <body className="grain min-h-screen bg-tesseract-base font-body text-tesseract-primary antialiased">
        <LenisProvider>
          <LoadingScreen />
          <CustomCursor />
          <AnnouncementBar />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
