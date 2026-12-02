import React, { useId } from "react";

// Both halves share endpoints and tangents so the horizontal loop closes smoothly.
const band = "M0 48 C40 48 60 16 100 16 S160 48 200 48 S260 16 300 16 S360 48 400 48 V80 H0Z";

export default function PreviewWaves() {
  const id = useId().replace(/:/g, "");
  return (
    <span className="oxy-silk" aria-hidden="true">
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" focusable="false">
        <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--silk-edge, #79d88b)" />
          <stop offset="1" stopColor="var(--silk-fill, #005b40)" stopOpacity=".25" />
        </linearGradient></defs>
        {[0, 1, 2].map(layer => (
          <g key={layer} transform={"translate(0 " + layer * 7 + ")"}>
            <path className={"oxy-silk-band layer-" + layer} d={band} fill={layer === 0 ? "#005b40" : "url(#" + id + ")"} stroke={layer === 2 ? "var(--silk-edge, #b8f45a)" : "none"} strokeWidth=".6" />
          </g>
        ))}
      </svg>
    </span>
  );
}
