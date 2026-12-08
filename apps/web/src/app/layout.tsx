import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: "Radar GLP-1 e peptídeos sintéticos irregulares no Brasil. Monitor Nacional de Apreensão & Ações Fiscais. Últimos 12 meses.",
  description:
    "Caneta Confiscada - Banco de dados nacional georreferenciado e auditável de apreensões e medidas regulatórias sobre canetas emagrecedoras, peptídeos sintéticos irregulares e agonistas de GLP-1 no Brasil.",
  icons: {
    icon: [
      { url: `${basePath}/icon.svg`, type: "image/svg+xml" }
    ],
    shortcut: `${basePath}/icon.svg`,
    apple: `${basePath}/icon.svg`,
  },
  openGraph: {
    title: "Radar GLP-1 e peptídeos sintéticos irregulares no Brasil. Monitor Nacional de Apreensão & Ações Fiscais. Últimos 12 meses.",
    description: "Caneta Confiscada - Monitor Nacional de Apreensões & Ações Fiscais sobre agonistas de GLP-1 e peptídeos sintéticos irregulares no Brasil.",
    siteName: "Caneta Confiscada",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href={`${basePath}/icon.svg`} type="image/svg+xml" />
      </head>
      <body className="bg-[#090d16] text-slate-100 antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
