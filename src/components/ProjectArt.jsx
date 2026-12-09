/**
 * Generative vector cover artwork for editorial project cards.
 * Keeps assets crisp at any DPI with zero external image dependencies.
 */
export default function ProjectArt({ motif, accent, accentInk }) {
  if (motif === "grid-waves") {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="480" height="260" fill={accent} />
        <g stroke={accentInk} strokeOpacity="0.22" strokeWidth="1">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 44} y1="0" x2={i * 44} y2="260" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 40} x2="480" y2={i * 40} />
          ))}
        </g>
        <path
          d="M0 175 C 90 110, 170 220, 260 140 C 330 80, 410 175, 480 110 L480 260 L0 260 Z"
          fill="#141413"
          fillOpacity="0.9"
        />
        <path
          d="M0 155 C 110 95, 190 205, 290 120 C 365 65, 420 140, 480 95"
          fill="none"
          stroke="#D9FF3F"
          strokeWidth="3"
        />
        <circle cx="290" cy="120" r="10" fill="#D9FF3F" />
        <circle cx="145" cy="145" r="6" fill={accentInk} />
      </svg>
    );
  }

  if (motif === "radar-rings") {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="480" height="260" fill={accent} />
        <circle cx="240" cy="130" r="165" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
        <circle cx="240" cy="130" r="120" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="240" cy="130" r="78" fill="none" stroke="#D9FF3F" strokeWidth="2.5" />
        <circle cx="240" cy="130" r="34" fill="#141413" />
        <line x1="240" y1="0" x2="240" y2="260" stroke="#FFFFFF" strokeOpacity="0.18" />
        <line x1="0" y1="130" x2="480" y2="130" stroke="#FFFFFF" strokeOpacity="0.18" />
        <rect x="292" y="72" width="110" height="30" rx="15" fill="#D9FF3F" />
        <text x="347" y="91" textAnchor="middle" fill="#141413" fontSize="11" fontFamily="monospace" fontWeight="700">
          200 OK · 12ms
        </text>
      </svg>
    );
  }

  if (motif === "kinetic-blocks") {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="480" height="260" fill={accent} />
        <rect x="28" y="28" width="140" height="204" rx="12" fill="#141413" />
        <rect x="184" y="28" width="128" height="96" rx="12" fill="#FF4D29" />
        <rect x="184" y="138" width="268" height="94" rx="12" fill="#FBF8F3" stroke="#141413" strokeWidth="2" />
        <rect x="326" y="28" width="126" height="96" rx="48" fill="#2342FF" />
        <text x="52" y="116" fill="#D9FF3F" fontSize="58" fontFamily="Georgia, serif" fontStyle="italic">
          Aa
        </text>
        <text x="52" y="152" fill="#FBF8F3" fontSize="12" fontFamily="monospace">
          OPTICAL · 700
        </text>
        <text x="208" y="196" fill="#141413" fontSize="26" fontFamily="sans-serif" fontWeight="800">
          FLUID_SCALE()
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 260"
      className="h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="480" height="260" fill={accent} />
      {Array.from({ length: 6 }).map((_, idx) => (
        <g key={idx} transform={`translate(32, ${28 + idx * 36})`}>
          <rect width="416" height="24" rx="4" fill="#FBF8F3" fillOpacity={idx === 2 ? 1 : 0.1} />
          <rect
            x="10"
            y="8"
            width={110 + (idx % 3) * 45}
            height="8"
            rx="4"
            fill={idx === 2 ? "#FF4D29" : "#D9FF3F"}
          />
          <rect
            x="330"
            y="8"
            width="70"
            height="8"
            rx="4"
            fill={idx === 2 ? "#141413" : "#FBF8F3"}
            fillOpacity={idx === 2 ? 0.85 : 0.4}
          />
        </g>
      ))}
    </svg>
  );
}
