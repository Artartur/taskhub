import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "TaskHub",
  description: "An application where you can create tasks to be done",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className={`h-full ${dmSans.variable}`}>
      <body className="min-h-full flex flex-col font-(family-name:--font-dm-sans) antialiased">
        {children}
      </body>
    </html>
  );
}
