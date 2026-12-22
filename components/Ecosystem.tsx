"use client";

import { useReducedMotion } from "framer-motion";

const nodes = [
  { label: "Idea", x: 70, y: 78 },
  { label: "Architecture", x: 210, y: 168 },
  { label: "AI / Backend", x: 350, y: 78 },
  { label: "Automation", x: 490, y: 168 },
  { label: "Cloud", x: 630, y: 78 },
  { label: "Deployment", x: 770, y: 168 },
];

const Ecosystem = () => {
  const reduce = useReducedMotion();

  return (
    <div className="panel relative overflow-hidden p-5 sm:p-7">
      <p className="kicker">Engineering ecosystem</p>
      <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
        From a real problem to a deployed and supported system.
      </p>
      <svg viewBox="0 0 840 260" className="mt-4 h-auto w-full" role="img" aria-label="Idea to deployment workflow">
        <defs>
          <linearGradient id="eco-line" x1="0" x2="1">
            <stop offset="0%" stopColor="#c8f542" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#c8f542" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {nodes.map((node, index) => {
          const next = nodes[index + 1];
          return (
            <g key={node.label}>
              {next ? (
                <line
                  x1={node.x + 28}
                  y1={node.y}
                  x2={next.x - 28}
                  y2={next.y}
                  stroke="url(#eco-line)"
                  strokeWidth="1.5"
                />
              ) : null}
              {!reduce && next ? (
                <circle r="3.5" fill="#c8f542">
                  <animateMotion
                    dur={`${3.6 + index * 0.25}s`}
                    repeatCount="indefinite"
                    path={`M${node.x + 28},${node.y} L${next.x - 28},${next.y}`}
                  />
                </circle>
              ) : null}
              <circle cx={node.x} cy={node.y} r="26" fill="#12151a" stroke="#c8f542" strokeOpacity="0.55" />
              <circle cx={node.x} cy={node.y} r="4" fill="#c8f542">
                {!reduce ? (
                  <animate
                    attributeName="opacity"
                    values="0.4;1;0.4"
                    dur={`${2 + index * 0.25}s`}
                    repeatCount="indefinite"
                  />
                ) : null}
              </circle>
              <text
                x={node.x}
                y={node.y + 48}
                textAnchor="middle"
                fill="#a7adb8"
                fontSize="12"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default Ecosystem;
