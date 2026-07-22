import type { Metadata } from "next";
import { Zilla_Slab, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Direction « Le poinçon, pas le vernis » — voir DESIGN-SYSTEM.md.
// Zilla Slab (titres, esprit gravé) + Archivo (texte courant) + IBM Plex Mono
// (utilitaire : prix, fiches matière, poinçon).
const heading = Zilla_Slab({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading-slab",
  display: "swap",
});

const body = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-utility",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURÉA — L'Ensemble Trio de Bracelets | Acier inoxydable, or & argent",
  description:
    "L'Ensemble Trio de Bracelets AURÉA : un jonc et deux chaînes fines à superposer. Acier inoxydable doré à l'or fin, anti-ternissement, hypoallergénique, waterproof. Livraison gratuite, paiement à la livraison.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
