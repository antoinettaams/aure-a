"use client";

import { useState, useEffect, useRef } from "react";

export type Tone = "gold" | "silver";

// Aplats du token de finition (--color-brass / --color-pewter) — jamais de dégradé.
const TONES: Record<Tone, { accent: string; label: string }> = {
  gold: { accent: "#96773A", label: "FINITION OR" },
  silver: { accent: "#82878B", label: "FINITION ARGENT" },
};

// Emplacement image en attente des vraies photos — reprend le poinçon AURÉA
// et la palette du design system. Jamais présenté comme une vraie photo produit.
function placeholder(tone: Tone, caption: string): string {
  const t = TONES[tone];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#E0E4D8"/>
      <!-- trait de superposition (triple-trait de marque) -->
      <rect x="180" y="255" width="240" height="4" rx="2" fill="#14181A"/>
      <rect x="196" y="273" width="180" height="4" rx="2" fill="#14181A" opacity=".55"/>
      <rect x="212" y="291" width="120" height="4" rx="2" fill="#14181A" opacity=".3"/>
      <!-- poinçon hexagonal -->
      <polygon points="300,150 341,174 341,222 300,246 259,222 259,174" fill="#14181A"/>
      <text x="300" y="193" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="600" letter-spacing="1" fill="#E0E4D8">AU</text>
      <text x="300" y="210" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" letter-spacing="1.5" fill="#E0E4D8" opacity=".8">316L</text>
      <rect x="240" y="330" width="120" height="3" fill="${t.accent}"/>
      <text x="300" y="372" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" letter-spacing="2" fill="#565C52">[[PHOTO À VENIR]]</text>
      <text x="300" y="396" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" letter-spacing="1.5" fill="#5A6156">${caption || t.label}</text>
      <text x="300" y="440" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="#8B927F">Déposez vos photos dans /public/images</text>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
}

export default function ProductImage({
  src,
  alt,
  tone = "gold",
  caption = "",
}: {
  src: string;
  alt: string;
  tone?: Tone;
  caption?: string;
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const ref = useRef<HTMLImageElement>(null);

  // L'erreur 404 peut survenir avant l'hydratation (onError manqué) :
  // on vérifie au montage si l'image a déjà échoué.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setImgSrc(placeholder(tone, caption));
    }
  }, [tone, caption]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(placeholder(tone, caption))}
    />
  );
}
