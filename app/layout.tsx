import type { Metadata } from "next";
import { Zilla_Slab, Archivo, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { META_PIXEL_ID } from "@/lib/config";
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
      <head>
        {/* Vérification de domaine Meta (Business Manager) */}
        <meta name="facebook-domain-verification" content="2wogg1jcocjpqvsmk804vqk6a846w3" />
        {/* Meta (Facebook) Pixel — AZ boutique */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
