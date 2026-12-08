import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Felipe Moura · Desenvolvedor Júnior",
  description:
    "Portfólio do Felipe Moura, desenvolvedor júnior formado em Engenharia de Software. Projetos com Python, TypeScript, Next.js e PostgreSQL, do banco de dados ao deploy.",
  openGraph: {
    title: "Felipe Moura · Desenvolvedor Júnior",
    description: "Do banco de dados ao deploy. Projetos com Python, TypeScript, Next.js e PostgreSQL.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
