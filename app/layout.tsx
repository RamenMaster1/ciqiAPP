import type { Metadata } from "next";
import { Inter, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { ViewTransitions } from "next-view-transitions";
import Footer from "./components/Footer";
import { Toaster } from "@/components/ui/toaster";
import NextAuthSessionProvider from "@/providers/NextAuthSessionProvider";
import ReduxProvider from "@/providers/ReduxProvider";
import { Toaster as ToastMsg } from "react-hot-toast";
import ScrollToTopButton from "./components/TopScroller";

// Use a font combination suitable for Chinese
const inter = Inter({ subsets: ["latin"] });
const notoSerifSC = Noto_Serif_SC({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-noto-serif'
});

export const metadata: Metadata = {
  title: "Yu Hong Lin Porcelain | Inheriting the Beauty of 1000 Years of Porcelain Art",
  description: "Yu Hong Lin Porcelain focuses on the display and sale of high-quality Jingdezhen porcelain. Blue and white porcelain, famille rose, underglaze colors, and other exquisite porcelain, inherit the 1000-year-old Chinese porcelain culture, with each piece being a work of art.",
  keywords: "Yu Hong Lin Porcelain, Jingdezhen Porcelain, Blue and White Porcelain, Famille Rose Porcelain, Underglaze Color, Ceramic Art, Chinese Porcelain, Teapots, Vases, Art Ornaments",
  authors: [{ name: "Yu Hong Lin Porcelain" }],
  openGraph: {
    title: "Yu Hong Lin Porcelain | Inheriting the Beauty of 1000 Years of Porcelain Art",
    description: "Selected high-quality Jingdezhen porcelain, inheriting 1000 years of Chinese porcelain culture",
    type: "website",
    locale: "zh_CN",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="zh-CN">
        <body className={`${inter.className} ${notoSerifSC.variable}`}>
          <NextAuthSessionProvider>
            <ReduxProvider>
              <Navbar />
              <ToastMsg 
                position="bottom-right"
                toastOptions={{
                  style: {
                    background: '#1f2937',
                    color: '#fff',
                  },
                  success: {
                    iconTheme: {
                      primary: '#10b981',
                      secondary: '#fff',
                    },
                  },
                }}
              />
              {children}
              <ScrollToTopButton />
              <Toaster />
              <Footer />
            </ReduxProvider>
          </NextAuthSessionProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
