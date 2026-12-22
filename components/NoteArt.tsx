type NoteArtProps = {
  tone: string;
};

const NoteArt = ({ tone }: NoteArtProps) => {
  const common = "h-full w-full";

  if (tone === "ai") {
    return (
      <svg viewBox="0 0 640 360" className={common} aria-hidden="true">
        <rect width="640" height="360" fill="#12160f" />
        <circle cx="168" cy="180" r="74" fill="none" stroke="#c8f542" strokeOpacity="0.55" />
        <circle cx="168" cy="180" r="18" fill="#c8f542" fillOpacity="0.18" />
        <circle cx="360" cy="108" r="34" fill="none" stroke="#f3f1ea" strokeOpacity="0.28" />
        <circle cx="360" cy="252" r="34" fill="none" stroke="#f3f1ea" strokeOpacity="0.28" />
        <circle cx="512" cy="180" r="52" fill="none" stroke="#c8f542" strokeOpacity="0.4" />
        <path d="M186 180h140M394 122l86 46M394 238l86-46" stroke="#c8f542" strokeOpacity="0.45" />
        <text x="48" y="48" fill="#c8f542" fontSize="14" fontFamily="IBM Plex Mono, monospace">
          01
        </text>
      </svg>
    );
  }

  if (tone === "llm") {
    return (
      <svg viewBox="0 0 640 360" className={common} aria-hidden="true">
        <rect width="640" height="360" fill="#10151c" />
        <rect x="64" y="72" width="220" height="216" rx="8" fill="none" stroke="#f3f1ea" strokeOpacity="0.22" />
        <rect x="356" y="72" width="220" height="216" rx="8" fill="none" stroke="#c8f542" strokeOpacity="0.5" />
        <path d="M96 128h156M96 168h128M96 208h142M96 248h110" stroke="#8b93a0" />
        <path d="M388 128h156M388 168h118M388 208h136M388 248h96" stroke="#c8f542" strokeOpacity="0.7" />
        <text x="48" y="48" fill="#c8f542" fontSize="14" fontFamily="IBM Plex Mono, monospace">
          02
        </text>
      </svg>
    );
  }

  if (tone === "docs") {
    return (
      <svg viewBox="0 0 640 360" className={common} aria-hidden="true">
        <rect width="640" height="360" fill="#141810" />
        <rect x="88" y="64" width="188" height="236" rx="8" fill="#1b2116" stroke="#c8f542" strokeOpacity="0.35" />
        <path d="M120 124h124M120 164h96M120 204h112M120 244h84" stroke="#8b93a0" />
        <circle cx="430" cy="180" r="70" fill="none" stroke="#c8f542" strokeOpacity="0.7" />
        <path d="M400 182l22 22 42-46" fill="none" stroke="#c8f542" strokeWidth="4" />
        <text x="48" y="48" fill="#c8f542" fontSize="14" fontFamily="IBM Plex Mono, monospace">
          03
        </text>
      </svg>
    );
  }

  if (tone === "flow") {
    return (
      <svg viewBox="0 0 640 360" className={common} aria-hidden="true">
        <rect width="640" height="360" fill="#0f141a" />
        {[88, 220, 352, 484].map((x, index) => (
          <g key={x}>
            <rect
              x={x}
              y="140"
              width="68"
              height="68"
              rx="10"
              fill="none"
              stroke={index === 3 ? "#c8f542" : "#f3f1ea"}
              strokeOpacity="0.55"
            />
            {index < 3 ? <path d={`M${x + 76} 174h36`} stroke="#c8f542" strokeOpacity="0.5" /> : null}
          </g>
        ))}
        <text x="48" y="48" fill="#c8f542" fontSize="14" fontFamily="IBM Plex Mono, monospace">
          04
        </text>
      </svg>
    );
  }

  if (tone === "cloud") {
    return (
      <svg viewBox="0 0 640 360" className={common} aria-hidden="true">
        <rect width="640" height="360" fill="#11161d" />
        <path
          d="M176 220h292a52 52 0 0 0 0-104 74 74 0 0 0-142-18 56 56 0 0 0-134 34 48 48 0 0 0 0 88Z"
          fill="none"
          stroke="#c8f542"
          strokeOpacity="0.65"
        />
        <path d="M140 268h360M188 300h264" stroke="#f3f1ea" strokeOpacity="0.16" />
        <text x="48" y="48" fill="#c8f542" fontSize="14" fontFamily="IBM Plex Mono, monospace">
          05
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 360" className={common} aria-hidden="true">
      <rect width="640" height="360" fill="#14110f" />
      <rect x="92" y="78" width="456" height="204" rx="16" fill="none" stroke="#c8f542" strokeOpacity="0.4" />
      <circle cx="176" cy="180" r="32" fill="none" stroke="#c8f542" />
      <path d="M232 156h236M232 204h176" stroke="#8b93a0" />
      <text x="48" y="48" fill="#c8f542" fontSize="14" fontFamily="IBM Plex Mono, monospace">
        06
      </text>
    </svg>
  );
};

export default NoteArt;
