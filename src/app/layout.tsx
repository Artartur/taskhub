import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="pt-br" className={"h-full antialiased"}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
