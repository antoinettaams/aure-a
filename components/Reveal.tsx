"use client";

import { useEffect, useRef, useState } from "react";

// Apparition discrète au scroll (fondu + léger décalage), jamais de parallax.
// Par défaut le contenu est visible (rendu serveur, JS désactivé, robots) :
// on ne le masque que si, au montage, l'élément est confirmé hors écran —
// jamais de contenu qui reste invisible faute de JavaScript.
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top >= window.innerHeight * 0.92) {
      setPending(true);
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setPending(false);
            io.disconnect();
          }
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
      );
      io.observe(el);
      return () => io.disconnect();
    }
  }, []);

  return (
    <div ref={ref} className={`reveal-anim${pending ? " reveal-hidden" : ""}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
