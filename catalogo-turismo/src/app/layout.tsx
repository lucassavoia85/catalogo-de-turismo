import type { Metadata } from "next";
import "@/styles/globals.css";
import Header from "./components/header";
import Footer from "./components/Footer";
export const metadata: Metadata = {
  title: "Catalogo de Turismo",
  description: "Neste catalogo de turismo você encontrará os melhores lugares para viajar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
