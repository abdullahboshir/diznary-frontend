import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Providers from "@/lib/providers/Providers";
import SmoothScrollProvider from "@/components/common/SmoothScrollProvider";
import { Toaster } from "@/components/ui/sonner";

const glatic = localFont({
  src: [
    {
      path: "../../public/fonts/Glatic-Bold.woff",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-glatic",
});

export const metadata: Metadata = {
  title: {
    default: "Diznary | Premium Digital Agency",
    template: "%s | Diznary Agency",
  },
  description: "Diznary is a full-service digital agency specializing in Branding, Digital Marketing, and Web Development. We build digital experiences that drive results.",
  keywords: ["Digital Agency", "Web Development", "Branding", "SEO", "Next.js", "Marketing"],
  authors: [{ name: "Diznary Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.diznary.com",
    title: "Diznary | Premium Digital Agency",
    description: "Transforming brands with premium design and cutting-edge technology.",
    siteName: "Diznary",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Diznary Agency",
      },
    ],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${glatic.variable}`}>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          forcedTheme="light"
          disableTransitionOnChange
        >
          <Providers>
            <SmoothScrollProvider>
              <div className="mx-auto max-w-[1920px] w-full min-h-screen bg-background shadow-2xl relative overflow-x-hidden">
                {children}
              </div>
              <Toaster />
            </SmoothScrollProvider>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
