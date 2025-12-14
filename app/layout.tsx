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

// 使用适合中文的字体组合
const inter = Inter({ subsets: ["latin"] });
const notoSerifSC = Noto_Serif_SC({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-noto-serif'
});

export const metadata: Metadata = {
  title: "御鸿霖瓷器 | 传承千年瓷艺之美",
  description: "御鸿霖瓷器，专注于高品质景德镇瓷器的展示与销售。青花瓷、粉彩、釉下彩等精品瓷器，传承中国千年瓷艺文化，每一件都是艺术珍品。",
  keywords: "御鸿霖瓷器,景德镇瓷器,青花瓷,粉彩瓷,釉下彩,陶瓷艺术,中国瓷器,茶具,花瓶,艺术摆件",
  authors: [{ name: "御鸿霖瓷器" }],
  openGraph: {
    title: "御鸿霖瓷器 | 传承千年瓷艺之美",
    description: "精选景德镇高品质瓷器，传承中国千年瓷艺文化",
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