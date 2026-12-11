import { memo } from "react";

const closes = [
  100, 102, 101, 104, 103, 106, 105, 108, 107, 110, 109, 112, 111, 108, 104, 100, 97, 99, 98, 102, 105, 108, 111, 114,
  113, 116, 118, 117, 120, 122, 121, 125,
];

const WIDTH = 640;
const HEIGHT = 320;
const PAD_X = 24;
const PAD_Y = 28;
const MIN = 92;
const MAX = 130;
const SLOT = (WIDTH - PAD_X * 2) / closes.length;

const x = (index: number) => PAD_X + SLOT * index + SLOT / 2;
const y = (price: number) => PAD_Y + ((MAX - price) / (MAX - MIN)) * (HEIGHT - PAD_Y * 2);

const candles = closes.map((close, index) => {
  const open = index === 0 ? close - 1 : closes[index - 1];
  const wick = 1.2 + ((index * 7) % 5) * 0.45;

  return {
    open,
    close,
    high: Math.max(open, close) + wick,
    low: Math.min(open, close) - wick,
  };
});

const LIQUIDITY_PRICE = 112.8;

export const CandleChart = memo(() => (
  <svg
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    className="block h-auto w-full"
    role="img"
    aria-label="Illustrative candlestick chart showing a liquidity sweep followed by a break of structure"
  >
    {[0.2, 0.4, 0.6, 0.8].map((ratio) => (
      <line
        key={ratio}
        x1={PAD_X}
        x2={WIDTH - PAD_X}
        y1={PAD_Y + ratio * (HEIGHT - PAD_Y * 2)}
        y2={PAD_Y + ratio * (HEIGHT - PAD_Y * 2)}
        stroke="#30363d"
        strokeWidth="1"
      />
    ))}

    <rect
      x={x(16) - SLOT * 0.8}
      y={y(100.5)}
      width={SLOT * 3.6}
      height={y(95) - y(100.5)}
      fill="#1f6feb"
      fillOpacity="0.18"
      stroke="#1f6feb"
      strokeOpacity="0.6"
      strokeDasharray="4 3"
    />
    <text x={x(16) - SLOT * 0.7} y={y(95) + 15} fill="#79c0ff" fontSize="11" fontFamily="monospace">
      Order block
    </text>

    <line
      x1={x(11)}
      x2={x(23) + SLOT}
      y1={y(LIQUIDITY_PRICE)}
      y2={y(LIQUIDITY_PRICE)}
      stroke="#d29922"
      strokeWidth="1.5"
      strokeDasharray="6 4"
    />
    <text x={x(11)} y={y(LIQUIDITY_PRICE) - 8} fill="#e3b341" fontSize="11" fontFamily="monospace">
      Liquidity
    </text>

    {candles.map((candle, index) => {
      const up = candle.close >= candle.open;
      const color = up ? "#3fb950" : "#f85149";
      const top = y(Math.max(candle.open, candle.close));
      const bottom = y(Math.min(candle.open, candle.close));

      return (
        <g key={index}>
          <line x1={x(index)} x2={x(index)} y1={y(candle.high)} y2={y(candle.low)} stroke={color} strokeWidth="1.5" />
          <rect
            x={x(index) - SLOT * 0.3}
            y={top}
            width={SLOT * 0.6}
            height={Math.max(2, bottom - top)}
            rx="1"
            fill={color}
          />
        </g>
      );
    })}

    <line x1={x(23)} x2={x(23)} y1={y(114.5)} y2={y(123)} stroke="#a371f7" strokeWidth="1.5" />
    <polygon
      points={`${x(23) - 4},${y(123) + 8} ${x(23) + 4},${y(123) + 8} ${x(23)},${y(123)}`}
      fill="#a371f7"
    />
    <text x={x(23) - 14} y={y(123) - 8} fill="#d2a8ff" fontSize="11" fontFamily="monospace">
      BOS
    </text>
  </svg>
));

CandleChart.displayName = "CandleChart";
