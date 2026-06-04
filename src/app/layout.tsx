import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LoginModal } from "@/components/auth/login-modal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SL AI Academy | Learn AI with Steven Lelham",
    template: "%s | SL AI Academy",
  },
  description:
    "SL AI Academy by Steven Lelham — master artificial intelligence from beginner to intermediate with interactive courses, demos, and a supportive community.",
  keywords: [
    "AI education",
    "machine learning",
    "prompt engineering",
    "Steven Lelham",
    "SL AI Academy",
  ],
  authors: [{ name: "Steven Lelham" }],
  openGraph: {
    title: "SL AI Academy | Learn AI with Steven Lelham",
    description:
      "Interactive AI courses, demos, and resources for beginners and intermediate learners.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <LoginModal />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}