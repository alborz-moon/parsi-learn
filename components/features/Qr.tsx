import type { ReactNode } from "react";

// Deterministic decorative QR-like pattern (mock only, not scannable).
export default function Qr({ value, size = 96 }: { value: string; size?: number }) {
  const n = 21;
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  let s = h || 1;
  const corners: [number, number][] = [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ];
  const cells: ReactNode[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let on: boolean | null = null;
      for (const [cx, cy] of corners) {
        const lx = x - cx;
        const ly = y - cy;
        if (lx >= -1 && lx <= 7 && ly >= -1 && ly <= 7) {
          if (lx < 0 || lx > 6 || ly < 0 || ly > 6) {
            on = false;
          } else {
            on = lx === 0 || lx === 6 || ly === 0 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4);
          }
        }
      }
      if (on === null) {
        s ^= s << 13;
        s >>>= 0;
        s ^= s >>> 17;
        s ^= s << 5;
        s >>>= 0;
        on = (s & 1) === 1;
      }
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />);
    }
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1 -1 ${n + 2} ${n + 2}`}
      aria-hidden="true"
      style={{ background: "#fff", borderRadius: 6 }}
      fill="#123B50"
      shapeRendering="crispEdges"
    >
      {cells}
    </svg>
  );
}
