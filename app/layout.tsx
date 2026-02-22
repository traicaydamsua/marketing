import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GetPay Agency - Dịch vụ Marketing, SEO & Thiết kế Website",
  description:
    "Dịch vụ marketing tổng thể: SEO, thiết kế website, chạy quảng cáo giúp doanh nghiệp tăng trưởng khách hàng và doanh thu bền vững.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
