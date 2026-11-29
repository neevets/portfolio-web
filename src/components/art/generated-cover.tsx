import { memo } from "react";

const palettes = [
  ["#E4572E", "#F3A712", "#1B1B3A", "#F6F1D1"],
  ["#2B2D42", "#EF233C", "#EDF2F4", "#8D99AE"],
  ["#0B3954", "#BFD7EA", "#FF6663", "#E0FF4F"],
  ["#7B2CBF", "#C77DFF", "#10002B", "#E0AAFF"],
  ["#003D2E", "#00A86B", "#F4F1DE", "#E07A5F"],
  ["#F6BD60", "#F7EDE2", "#84A59D", "#F28482"],
  ["#111111", "#F2F2F2", "#D90429", "#8D99AE"],
  ["#264653", "#2A9D8F", "#E9C46A", "#E76F51"],
];

const createRandom = (seed: number) => {
  let state = seed + 0x6d2b79f5;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const round = (value: number) => Math.round(value * 10) / 10;

const Stripes = ({ c, random }: { c: string[]; random: () => number }) => {
  const angle = Math.round(random() * 90);
  const width = 6 + Math.round(random() * 10);
  const bars = Array.from({ length: 14 }, (_, index) => index);

  return (
    <g transform={`rotate(${angle} 50 50)`}>
      {bars.map((index) => (
        <rect
          key={index}
          x={-40 + index * width}
          y={-40}
          width={width / 2 + random() * (width / 2)}
          height={180}
          fill={index % 3 === 0 ? c[2] : index % 2 === 0 ? c[1] : c[3]}
        />
      ))}
    </g>
  );
};

const Rings = ({ c, random }: { c: string[]; random: () => number }) => {
  const cx = 30 + random() * 40;
  const cy = 30 + random() * 40;

  return (
    <g fill="none">
      {[6, 14, 22, 30, 38, 46, 54, 62].map((radius, index) => (
        <circle
          key={radius}
          cx={round(cx)}
          cy={round(cy)}
          r={radius}
          stroke={c[1 + (index % 3)]}
          strokeWidth={4 + (index % 2) * 3}
        />
      ))}
    </g>
  );
};

const Dots = ({ c, random }: { c: string[]; random: () => number }) => {
  const cells = Array.from({ length: 36 }, (_, index) => index);

  return (
    <g>
      {cells.map((index) => (
        <circle
          key={index}
          cx={10 + (index % 6) * 16}
          cy={10 + Math.floor(index / 6) * 16}
          r={round(2 + random() * 6)}
          fill={index % 5 === 0 ? c[2] : c[1]}
        />
      ))}
      <circle cx={round(30 + random() * 40)} cy={round(30 + random() * 40)} r={round(18 + random() * 12)} fill={c[3]} opacity="0.92" />
    </g>
  );
};

const Circles = ({ c, random }: { c: string[]; random: () => number }) => (
  <g>
    <circle cx={round(30 + random() * 15)} cy={round(35 + random() * 15)} r={round(28 + random() * 10)} fill={c[1]} />
    <circle cx={round(55 + random() * 15)} cy={round(45 + random() * 15)} r={round(26 + random() * 10)} fill={c[2]} opacity="0.92" />
    <circle cx={round(40 + random() * 20)} cy={round(65 + random() * 10)} r={round(20 + random() * 8)} fill={c[3]} opacity="0.92" />
  </g>
);

const Waves = ({ c, random }: { c: string[]; random: () => number }) => {
  const amplitude = 6 + random() * 10;

  return (
    <g fill="none" strokeLinecap="round" strokeWidth="6">
      {[12, 28, 44, 60, 76, 92].map((y, index) => (
        <path
          key={y}
          d={`M-5 ${y} C 15 ${round(y - amplitude)}, 35 ${round(y + amplitude)}, 55 ${y} S 90 ${round(y - amplitude)}, 105 ${y}`}
          stroke={c[1 + (index % 3)]}
        />
      ))}
    </g>
  );
};

const Split = ({ c, random }: { c: string[]; random: () => number }) => (
  <g>
    <rect x="50" width="50" height="100" fill={c[1]} />
    <circle cx="50" cy={round(40 + random() * 20)} r={round(24 + random() * 8)} fill={c[2]} />
    <rect x={round(10 + random() * 20)} y={round(60 + random() * 20)} width="22" height="22" fill={c[3]} />
  </g>
);

const Triangles = ({ c, random }: { c: string[]; random: () => number }) => (
  <g>
    <polygon points={`${round(10 + random() * 10)},90 50,${round(10 + random() * 10)} 92,90`} fill={c[1]} />
    <polygon points="50,90 74,52 98,90" fill={c[2]} />
    <circle cx={round(22 + random() * 10)} cy={round(24 + random() * 10)} r={round(9 + random() * 6)} fill={c[3]} />
  </g>
);

const patterns = [Stripes, Rings, Dots, Circles, Waves, Split, Triangles];

export const GeneratedCover = memo(({ seed }: { seed: number }) => {
  const random = createRandom(seed * 7919 + 13);
  const palette = palettes[(seed * 3 + Math.floor(seed / 8)) % palettes.length];
  const Pattern = patterns[seed % patterns.length];

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
      aria-hidden="true"
    >
      <rect width="100" height="100" fill={palette[0]} />
      <Pattern c={palette} random={random} />
    </svg>
  );
});

GeneratedCover.displayName = "GeneratedCover";
