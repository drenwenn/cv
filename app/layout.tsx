import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CV – Gauthier De Massary",
  description: "CV de Gauthier De Massary, étudiant en BUT 3e année.",
  // Icône vide : évite que le navigateur télécharge /favicon.ico.
  icons: { icon: "data:," },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <head>
        {/* Feuille d'impression dédiée (bonne pratique RWEB_0031) : en clair, sans fonds ni bande colorée. */}
        <style media="print">
          {
            "html:root{--background:#fff;--foreground:#2a2320;--muted:#5f4f47;--accent:#93492b;--soft:#fff}body{border:0}"
          }
        </style>
      </head>
      <body className="min-h-full border-t-8 border-accent">{children}</body>
    </html>
  );
}
