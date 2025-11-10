// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Import de nos composants "pro"
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OutilRapide.fr | Vos Outils Gratuits en Ligne",
  description: "La boîte à outils en ligne pour tous vos besoins. Convertisseurs, calculateurs, et bien plus. Simple, rapide et 100% gratuit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      
      {/*
        MODIFICATION "PRO" :
        On remplace "bg-gray-50" par un dégradé subtil
        de "gray-50" (haut) vers "white" (bas).
        C'est plus "premium" qu'un fond plat.
      */}
      <body className={`${inter.className} bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen flex flex-col`}>
        
        <Header />

        {/* Le "flex-grow" pousse le footer en bas */}
        <main className="flex-grow">
          {children}
        </main>
        
        <Footer />

      </body>
    </html>
  );
}