import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";



export const metadata: Metadata = {
  title: "Pizza App",
  description: "Pizza",
};

const montserratFont = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserratFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
