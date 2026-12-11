"use client";

import { useEffect, useRef } from "react";

const trackLines = [
  "M0 260 170 200 330 240 490 94 660 208 820 144 990 242 1160 122 1310 180 1440 112",
  "M0 440 180 350 350 410 520 310 700 390 890 310 1060 400 1240 290 1440 350",
];

const trackNodes = [
  [[170, 200], [490, 94], [820, 144], [990, 242], [1160, 122]],
  [[180, 350], [520, 310], [890, 310], [1240, 290]],
];

export function ModernizationHeroNetwork() {
  const tracks = useRef<Array<SVGGElement | null>>([]);

  useEffect(() => {
    tracks.current.forEach((track) => {
      if (!track) return;

      const travelX = 70 + Math.random() * 100;
      const travelY = -24 + Math.random() * 48;
      const direction = Math.random() < 0.5 ? -1 : 1;
      const duration = 4 + Math.random() * 4;
      const delay = -Math.random() * duration;

      track.style.setProperty("--motion-from-x", `${travelX * direction}px`);
      track.style.setProperty("--motion-to-x", `${travelX * direction * -1}px`);
      track.style.setProperty("--motion-from-y", `${travelY}px`);
      track.style.setProperty("--motion-to-y", `${travelY * -1}px`);
      track.style.setProperty("--motion-duration", `${duration}s`);
      track.style.setProperty("--motion-delay", `${delay}s`);
    });
  }, []);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-40"
      viewBox="0 0 1440 520"
      preserveAspectRatio="none"
      fill="none"
    >
      {trackLines.map((line, index) => (
        <g
          className="modernization-network-track"
          key={line}
          ref={(node) => { tracks.current[index] = node; }}
        >
          <path d={line} stroke="#737a7c" strokeWidth="1.4" />
          <g fill="#dc2e27">
            {trackNodes[index].map(([cx, cy]) => (
              <circle className="modernization-network-dot" cx={cx} cy={cy} r="4" key={`${cx}-${cy}`} />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}
