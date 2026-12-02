import React, { useId } from "react";

export default function PreviewAudienceIllustration({ lender }) {
  const id = useId();
  const paint = (name) => `url(#${id}-${name})`;
  const edge = lender ? "#9cdba8" : "#aebff0";
  const ink = lender ? "#124635" : "#283d63";
  const accent = lender ? "#197a47" : "#2563eb";

  return (
    <svg className="oxy-audience-art" viewBox="0 0 400 260" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2=".9" y2="1">
          <stop stopColor="#fffff9" />
          <stop offset="1" stopColor={edge} />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={edge} />
          <stop offset=".55" stopColor={ink} />
          <stop offset="1" stopColor={edge} />
        </linearGradient>
        <linearGradient id={`${id}-coin`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff6c7" />
          <stop offset=".5" stopColor="#f3bd3c" />
          <stop offset="1" stopColor="#b97b08" />
        </linearGradient>
      </defs>

      {/* Subtle architectural arc */}
      <g transform="rotate(-14 200 140)" fill="none" stroke={edge}>
        <ellipse cx="200" cy="140" rx="166" ry="62" opacity=".32" />
        <ellipse
          className="oxy-art-trace"
          cx="200"
          cy="140"
          rx="166"
          ry="62"
          pathLength="100"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="12 88"
        />
      </g>

      {/* Grounded soft shadow */}
      <ellipse cx="198" cy="222" rx="92" ry="14" fill={ink} opacity=".11" />

      <g className="oxy-art-float">
        <g transform="rotate(-7 196 130)">
          {/* Card depth rim + face */}
          <rect x="118" y="54" width="154" height="160" rx="18" fill={paint("rim")} opacity=".9" />
          <rect x="112" y="46" width="154" height="160" rx="18" fill={paint("face")} stroke="#ffffff" strokeWidth="1.5" />

          {lender ? (
            <g>
              {/* Verified investor header */}
              <rect x="130" y="66" width="40" height="40" rx="11" fill={accent} opacity=".14" />
              <circle cx="150" cy="80" r="6" fill={ink} />
              <path d="M139 98c2-9 20-9 22 0" fill={ink} />
              <rect x="180" y="74" width="64" height="6" rx="3" fill={ink} opacity=".82" />
              <rect x="180" y="88" width="44" height="5" rx="2.5" fill={ink} opacity=".42" />

              {/* Yield bars inside portfolio card */}
              {[
                [132, 146, 20, 26, 0.28],
                [158, 136, 20, 36, 0.45],
                [184, 124, 20, 48, 0.72],
                [210, 112, 20, 60, 0.95],
              ].map(([x, y, w, h, op]) => (
                <rect key={x} x={x} y={y} width={w} height={h} rx="5" fill={accent} opacity={op} />
              ))}
              <path
                d="M134 186h104"
                stroke={ink}
                strokeWidth="3"
                strokeLinecap="round"
                opacity=".28"
              />
            </g>
          ) : (
            <g>
              {/* Verified application header */}
              <rect x="130" y="64" width="28" height="28" rx="14" fill={accent} opacity=".16" />
              <path
                d="M138 78l4 4 9-9"
                fill="none"
                stroke={accent}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="167" y="70" width="64" height="6" rx="3" fill={ink} opacity=".82" />
              <rect x="167" y="83" width="42" height="5" rx="2.5" fill={ink} opacity=".4" />

              {/* Folded corner cue */}
              <path d="M222 47v21q0 6 6 6h37" fill="none" stroke={ink} strokeWidth="3" opacity=".28" />

              {/* Structured application rows */}
              <path
                d="M132 112h102M132 132h86M132 152h68"
                fill="none"
                stroke={ink}
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity=".65"
              />

              {/* e-Sign flourish */}
              <path
                d="M134 182c10-16 14-4 18-1s12-12 18-2c3 6 14 4 24 0"
                fill="none"
                stroke={accent}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>

        {lender ? (
          /* Embossed Gold ₹ Coin Stack */
          <g transform="translate(248 176) rotate(-8)">
            <ellipse cy="20" rx="36" ry="13" fill="#8b5a04" stroke="#f7df97" strokeWidth="1.2" />
            <ellipse cy="13" rx="36" ry="13" fill="#b47909" stroke="#f7df97" strokeWidth="1.2" />
            <ellipse cy="6" rx="36" ry="13" fill="#d99a1e" stroke="#fff0bd" strokeWidth="1.2" />
            <ellipse rx="36" ry="13" fill={paint("coin")} stroke="#fff7d6" strokeWidth="1.4" />
            <ellipse rx="25" ry="8" fill="none" stroke="#8f5800" strokeOpacity=".55" />
            <text
              x="0"
              y="3"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#6a4000"
              fontSize="13"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              ₹
            </text>
          </g>
        ) : (
          /* Sleek Digital e-Sign Stylus Pen */
          <g transform="translate(268 106) rotate(32)" strokeLinejoin="round">
            <path d="M-8 0q0-9 8-9t8 9v82L0 104l-8-22z" fill={paint("rim")} stroke="#ffffff" strokeWidth="1.2" />
            <path d="M-8 82H8l-8 22z" fill="#efe2c4" />
            <path d="m-2.5 97 2.5 7 3-7" fill={ink} />
            <path d="M-8 14H8" stroke="#ffffff" strokeWidth="4" opacity=".85" />
          </g>
        )}
      </g>
    </svg>
  );
}
