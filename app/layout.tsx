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
      <body className="min-h-full border-t-8 border-accent print:border-0">{children}</body>
    </html>
  );
}
