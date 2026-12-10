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
        {/* Feuille d'impression dédiée (bonne pratique RWEB_0031) : texte sombre sur blanc,
            sans fond holographique, carte ni dégradés (les navigateurs n'impriment pas les fonds). */}
        <style media="print">
          {
            "html:root{--card:#fff;--foreground:#111827;--muted:#4b5563;--subtle:#5f6672;--accent:#6d28d9;--line:#dcdce0}html{background:none}body{margin:0;max-width:none;box-shadow:none;border-radius:0}.titre{background:none;color:#1e293b}"
          }
        </style>
      </head>
      <body>{children}</body>
    </html>
  );
}
