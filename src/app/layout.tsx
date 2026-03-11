import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const siteUrl = "https://geteasysoft.vercel.app";

export const metadata: Metadata = {
  title: "GetEasySoft — Desenvolvimento Web Profissional",
  description:
    "Sites modernos, rápidos e que convertem visitantes em clientes. Desenvolvimento web sob medida para o seu negócio em Sergipe e todo o Brasil.",
  keywords: [
    "desenvolvimento web",
    "criação de sites",
    "sites profissionais",
    "web design",
    "Sergipe",
    "landing page",
    "site responsivo",
  ],
  authors: [{ name: "GetEasySoft" }],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "GetEasySoft",
    title: "GetEasySoft — Desenvolvimento Web Profissional",
    description:
      "Sites modernos, rápidos e que convertem visitantes em clientes. Desenvolvimento web sob medida para o seu negócio.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GetEasySoft — Desenvolvimento Web Profissional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GetEasySoft — Desenvolvimento Web Profissional",
    description:
      "Sites modernos, rápidos e que convertem visitantes em clientes.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${syne.variable} ${dmSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
