import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { MotionRoot } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "رواد كود | Rowad Code — حلول برمجية وتقنية متكاملة",
  description:
    "في رواد كود، نصمم ونطور مواقع الويب، تطبيقات الجوال، والأنظمة الذكية بأحدث التقنيات لنمنح مشروعك حضوراً رقمياً قوياً يواكب المستقبل.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Readex+Pro:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#FE6600] selection:text-white">
        <MotionRoot>
          <AppProvider>{children}</AppProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
