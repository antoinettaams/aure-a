"use client";

import { useState } from "react";
import ProductImage from "./ProductImage";
import { useOrder } from "./OrderProvider";

type Img = { src: string; alt: string; caption: string };

// Une série d'images par finition. Déposez vos photos dans /public/images.
const SETS: Record<"Or" | "Argent", Img[]> = {
  Or: [
    { src: "/images/or-1.jpg", alt: "Ensemble trio de bracelets doré sur présentoir", caption: "Trio complet" },
    { src: "/images/or-2.jpg", alt: "Détail du jonc doré", caption: "Le jonc poli" },
    { src: "/images/or-3.jpg", alt: "Chaînes fines dorées", caption: "Les chaînes" },
    { src: "/images/or-4.jpg", alt: "Bracelets dorés portés au poignet", caption: "Au poignet" },
  ],
  Argent: [
    { src: "/images/argent-1.jpg", alt: "Ensemble trio de bracelets argenté sur présentoir", caption: "Trio complet" },
    { src: "/images/argent-2.jpg", alt: "Détail du jonc argenté", caption: "Le jonc poli" },
    { src: "/images/argent-3.jpg", alt: "Chaînes fines argentées", caption: "Les chaînes" },
    { src: "/images/argent-4.jpg", alt: "Bracelets argentés portés au poignet", caption: "Au poignet" },
  ],
};

export default function Gallery() {
  const { finish } = useOrder();
  const [active, setActive] = useState(0);
  const tone = finish === "Or" ? "gold" : "silver";
  const images = SETS[finish];
  const idx = Math.min(active, images.length - 1);
  const main = images[idx];

  return (
    <div className="gallery">
      <div className="gallery-main">
        <span className="seal" aria-hidden="true">
          <span className="l1">3-EN-1</span>
          <span className="l2">316L</span>
        </span>
        {/* clé = remonte le composant pour réinitialiser l'état du fallback */}
        <ProductImage key={main.src} src={main.src} alt={main.alt} tone={tone} caption={main.caption} />
      </div>
      <div className="gallery-thumbs">
        {images.map((img, i) => (
          <button
            key={img.src}
            className={`thumb${i === idx ? " is-active" : ""}`}
            onClick={() => setActive(i)}
            aria-label={img.alt}
          >
            <ProductImage src={img.src} alt={img.alt} tone={tone} caption={img.caption} />
          </button>
        ))}
      </div>
    </div>
  );
}
