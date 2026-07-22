"use client";

import { useOrder, type Finish } from "./OrderProvider";

const OPTIONS: { value: Finish; label: string; sub: string; dot: string }[] = [
  { value: "Or", label: "Or", sub: "Placage PVD doré", dot: "brass" },
  { value: "Argent", label: "Argent", sub: "Acier poli naturel", dot: "pewter" },
];

export default function FinishSelector() {
  const { finish, setFinish } = useOrder();
  return (
    <div className="finish-selector">
      <span className="finish-legend">Finition — <strong>{finish}</strong></span>
      <div className="finish-options">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            type="button"
            className={`finish-card${finish === o.value ? " is-active" : ""}`}
            onClick={() => setFinish(o.value)}
            aria-pressed={finish === o.value}
          >
            <span className={`finish-dot ${o.dot}`} />
            <span className="finish-meta">
              <strong>{o.label}</strong>
              <small>{o.sub}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
