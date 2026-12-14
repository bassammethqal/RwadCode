import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { MotionRoot } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "رواد كود | Rowad Code — نصنع التقنية التي تقود أعمالك نحو المستقبل",
  description:
    "رواد كود شركة برمجيات وتقنية متخصصة في تطوير المواقع الإلكترونية، تطبيقات الجوال، الأنظمة الإدارية المخصصة، حلول التجارة الإلكترونية، وتصميم واجهات وتجربة المستخدم.",
  keywords: [
    "رواد كود",
    "Rowad Code",
    "شركة برمجيات",
    "تطوير مواقع الويب",
    "تطوير تطبيقات الجوال",
    "أنظمة إدارية مخصصة",
    "تصميم UI UX",
    "التجارة الإلكترونية",
    "الاستشارات التقنية",
  ],
  openGraph: {
    title: "رواد كود | Rowad Code — نصنع التقنية التي تقود أعمالك نحو المستقبل",
    description:
      "حلول تقنية وبرمجية متكاملة تساعد الأفراد والشركات على تطوير أعمالهم وتحسين كفاءتهم التشغيلية.",
    type: "website",
    locale: "ar_SA",
  },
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
