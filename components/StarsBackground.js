'use client';

import { useEffect, useState } from 'react';

// Rasi bintang Pisces: [x1, y1, x2, y2]
const LINES = [
  [18, 72, 23, 68], [23, 68, 29, 69], [29, 69, 32, 74], [32, 74, 28, 79], [28, 79, 21, 78], [21, 78, 18, 72],
  [29, 69, 36, 64], [36, 64, 44, 57], [44, 57, 51, 49], [51, 49, 57, 40], [57, 40, 62, 32], [62, 32, 67, 25],
  [67, 25, 72, 20], [72, 20, 79, 20], [79, 20, 83, 25], [83, 25, 80, 30], [80, 30, 73, 30], [73, 30, 67, 25],
];

// [cx, cy, r]
const STARS = [
  [18, 72, 0.55], [23, 68, 0.4], [29, 69, 0.5], [32, 74, 0.4], [28, 79, 0.45], [21, 78, 0.4],
  [36, 64, 0.35], [44, 57, 0.35], [51, 49, 0.4], [57, 40, 0.45], [62, 32, 0.35], [67, 25, 0.5],
  [72, 20, 0.45], [79, 20, 0.5], [83, 25, 0.4], [80, 30, 0.4], [73, 30, 0.45],
];

const AMBIENT_COUNT = 110;

export default function StarsBackground() {
  // Bintang acak dibuat di client saja supaya tidak terjadi hydration mismatch.
  const [ambient, setAmbient] = useState([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAmbient(
      Array.from({ length: AMBIENT_COUNT }, () => ({
        cx: (Math.random() * 100).toFixed(2),
        cy: (Math.random() * 100).toFixed(2),
        r: (Math.random() * 0.32 + 0.1).toFixed(2),
        style: reduced
          ? undefined
          : {
              animationDuration: `${(Math.random() * 3.5 + 2.5).toFixed(2)}s`,
              animationDelay: `${(Math.random() * 6).toFixed(2)}s`,
            },
      }))
    );
  }, []);

  return (
    <div id="stars-bg" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <g className="pisces-lines">
          {LINES.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>
        <g className="pisces-stars">
          {STARS.map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} style={{ animationDelay: `${(i * 0.3).toFixed(1)}s` }} />
          ))}
        </g>
        <g className="ambient-stars">
          {ambient.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} style={s.style} />
          ))}
        </g>
      </svg>
    </div>
  );
}
