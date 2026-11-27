import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export const metadata: Metadata = {
  title: "RS Properties — Real Estate Channel Partners | Ambernath, Mumbai",
  description:
    "RS Properties connects families and investors to handpicked homes across Ambernath, Badlapur, Kalyan and Ulhasnagar. Verified listings, honest advice and end-to-end support.",
  keywords: [
    "RS Properties",
    "real estate Ambernath",
    "property in Badlapur",
    "flats in Kalyan",
    "real estate channel partner Mumbai",
  ],
  openGraph: {
    title: "RS Properties — Find a place you'll love to come home to",
    description:
      "Handpicked homes and investment opportunities across Mumbai's fastest-growing suburbs.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain antialiased">
        <TooltipProvider>
          <Toaster position="top-center" />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
