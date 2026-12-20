import { useId as useSceneId } from "react";

const skies = {
  dusk: ["#262045", "#ee8897", "#ffe6b6", "#805578", "#48345d", "#201932"],
  tide: ["#163056", "#8edddd", "#fff5db", "#507695", "#2a4d76", "#102443"],
  dawn: ["#8c5266", "#ffc889", "#fff6b7", "#ce6d61", "#933f56", "#381e39"],
  forest: ["#142e3c", "#b5d5a1", "#f7ffd3", "#538c82", "#245961", "#0c2c36"],
  violet: ["#342362", "#dfa2e0", "#ffe3e1", "#8b69b0", "#563f86", "#221947"],
};

export function Landscape({ scene }: { scene: keyof typeof skies }) {
  const id = useSceneId();
  const [sky, horizon, sun, far, near, front] = skies[scene];
  const ocean = scene === "tide" || scene === "violet";
  return (
    <svg
      aria-hidden
      className="absolute inset-0 size-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover/scene:scale-105"
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={sky} />
          <stop offset=".64" stopColor={horizon} />
          <stop offset="1" stopColor={front} />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${id})`} />
      {Array.from({ length: 42 }, (_, i) => (
        <circle
          key={i}
          fill={sun}
          cx={(i * 163) % 400}
          cy={(i * i * 73) % 85}
          r={i % 3 ? 0.62 : 1.15}
          opacity=".65"
        />
      ))}
      <circle cx={ocean ? 144 : 268} cy="98" r="47" fill={sun} />
      <path
        fill={far}
        d="M0 121L58 90L99 113L159 68L226 131L253 112L311 137L367 80L400 101V240H0Z"
      />
      <path
        fill={near}
        d="M0 78L92 148L141 122L202 153L245 144L297 157L400 100V240H0Z"
      />
      {ocean ? (
        <g>
          <path fill={front} d="M0 149H400V240H0Z" />
          {Array.from({ length: 29 }, (_, i) => (
            <rect
              key={i}
              x={116 + ((i * 37) % 41)}
              y={151 + i * 3}
              width={6 + ((i * 11) % 34)}
              height="1.4"
              fill={sun}
              opacity={0.8 - i * 0.024}
            />
          ))}
        </g>
      ) : (
        <path fill={front} d="M0 142Q80 146 172 192T400 122V240H0Z" />
      )}
      {Array.from({ length: scene === "forest" ? 36 : 12 }, (_, i) => (
        <path
          key={i}
          d="M0 0l-10 1 6-13h-4l8-22 8 22h-4l6 13Z"
          fill={front}
          transform={`translate(${i % 2 ? 400 - ((i * 11) % 115) : (i * 11) % 123},${155 + ((i * 23) % 67)}) scale(${0.6 + (i % 7) * 0.29})`}
        />
      ))}
      <path fill={front} d="M0 145L101 186L194 212L342 159L400 138V240H0Z" />
      <path
        d="M96 61q6-2 10 4 4-6 10-4m16-16q5-2 8 3 3-5 8-3"
        stroke={front}
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}
