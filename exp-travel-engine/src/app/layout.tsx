import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/components/ui/Toast";
import { SkipLink } from "@/components/ui/SkipLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TripProvider } from "@/context/TripContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Exp Travel Engine | Premium Journey Planner",
  description: "Plan your perfect journey with AI-powered itinerary optimization, real-time weather updates, and personalized recommendations.",
  openGraph: {
    title: "Exp Travel Engine",
    description: "Your premium travel planning experience",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} antialiased min-h-screen flex flex-col`} suppressHydrationWarning>
        <ThemeProvider>
          <ToastProvider>
            <TripProvider>
              <SkipLink />
              <Header />
              <main id="main-content" className="flex-1 flex flex-col">
                {children}
              </main>
              <Footer />
            </TripProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
