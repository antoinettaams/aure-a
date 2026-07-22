// Jeu d'icônes SVG inline (style ligne, couleur via currentColor).
type Props = { name: string; className?: string };

const P: Record<string, React.ReactNode> = {
  check: <path d="M20 6 9 17l-5-5" />,
  cross: <path d="M6 6l12 12M18 6 6 18" />,
  // Goutte d'eau (waterproof)
  water: <path d="M12 3s6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 6-10 6-10Z" />,
  // Étincelle / éclat
  sparkle: <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z" />,
  // Goutte barrée (ne ternit pas)
  notarnish: (
    <>
      <path d="M12 4s5 5.5 5 9a5 5 0 0 1-8.5 3.5" />
      <path d="M5 5l14 14" />
    </>
  ),
  // Cœur (hypoallergénique / peau sensible)
  heart: <path d="M12 20s-7-4.6-7-9.4A3.6 3.6 0 0 1 12 7a3.6 3.6 0 0 1 7 3.6C19 15.4 12 20 12 20Z" />,
  // Maillons / chaîne
  link: (
    <>
      <rect x="3.5" y="9" width="9" height="6" rx="3" />
      <rect x="11.5" y="9" width="9" height="6" rx="3" />
    </>
  ),
  // Anneau / jonc
  ring: (
    <>
      <ellipse cx="12" cy="13" rx="7" ry="6" />
      <path d="M9 6l3 3 3-3" />
    </>
  ),
  // Couches / superposition (layering)
  layers: (
    <>
      <path d="M12 4 3 9l9 5 9-5-9-5Z" />
      <path d="M3 14l9 5 9-5" />
    </>
  ),
  // Médaille / qualité
  medal: (
    <>
      <circle cx="12" cy="14" r="5" />
      <path d="m9 9-2-5h10l-2 5M12 12l.9 1.8 2 .3-1.4 1.4.3 2L12 17l-1.8.9.3-2L9.1 14.4l2-.3L12 12Z" />
    </>
  ),
  // Boîte cadeau
  gift: (
    <>
      <rect x="4" y="9" width="16" height="11" rx="1" />
      <path d="M4 13h16M12 9v11M9 9a2 2 0 1 1 3-2 2 2 0 1 1 3 2" />
    </>
  ),
  // Boucliers / garantie
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.2 3 7.5 7 9 4-1.5 7-4.8 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5M21 20a6 6 0 0 0-4-5.6" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4V5Z" />,
  // Fermoir réglable
  clasp: (
    <>
      <path d="M7 9a4 4 0 0 0 0 6h3M17 15a4 4 0 0 0 0-6h-3" />
      <path d="M9 12h6" />
    </>
  ),
  // Feuille (éco / sans nickel)
  leaf: (
    <>
      <path d="M5 19c0-8 6-13 14-13 0 8-5 14-13 14a6 6 0 0 1-1-1Z" />
      <path d="M9 15c2-3 5-5 8-6" />
    </>
  ),
};

export default function Icon({ name, className = "svg-ic" }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {P[name] ?? P.check}
    </svg>
  );
}
