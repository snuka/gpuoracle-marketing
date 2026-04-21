"use client";

import { useEffect, useMemo, useRef } from "react";

interface SparklineChartProps {
  points: number[]; // y values only; x is evenly spaced
  width?: number;
  height?: number;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
  stroke: string;
  fillOpacity?: number;
  strokeWidth?: number;
  animate?: boolean;
  className?: string;
}

interface Pt {
  x: number;
  y: number;
}

function toLinePath(pts: Pt[]) {
  return pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`)
    .join(" ");
}

function toFillPath(pts: Pt[], baseY: number) {
  const w = pts[pts.length - 1]?.x ?? 0;
  return `${toLinePath(pts)} L${w.toFixed(2)},${baseY} L0,${baseY} Z`;
}

function pseudoNoise(x: number) {
  const s = Math.sin(x * 12.9898) * 43758.5453;
  return s - Math.floor(s) - 0.5;
}

export function SparklineChart({
  points,
  viewBoxWidth = 300,
  viewBoxHeight = 38,
  stroke,
  fillOpacity = 0.08,
  strokeWidth = 1.25,
  animate = true,
  className,
}: SparklineChartProps) {
  const lineRef = useRef<SVGPathElement | null>(null);
  const fillRef = useRef<SVGPathElement | null>(null);

  const basePts = useMemo<Pt[]>(() => {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const pad = 2;
    const innerH = viewBoxHeight - pad * 2;
    const last = points.length - 1;
    return points.map((v, i) => ({
      x: (i / last) * viewBoxWidth,
      y: pad + (1 - (v - min) / range) * innerH,
    }));
  }, [points, viewBoxWidth, viewBoxHeight]);

  const initialLine = useMemo(() => toLinePath(basePts), [basePts]);
  const initialFill = useMemo(
    () => toFillPath(basePts, viewBoxHeight),
    [basePts, viewBoxHeight],
  );

  useEffect(() => {
    if (!animate) return;
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const period = 2400 + Math.random() * 2800;
    const phase = Math.random() * Math.PI * 2;
    const amp = 0.9 + Math.random() * 1.3;
    const drift = 0.00008 + Math.random() * 0.00012;
    const noise = Math.random() * 1000;
    const offset = Math.random() * period;

    let rafId: number | null = null;

    const tick = (now: number) => {
      const t = (now + offset) / period;
      const last = basePts.length - 1;
      const pts = basePts.map((p, idx) => {
        const w = Math.pow(idx / last, 2.2);
        const wave = Math.sin(t * Math.PI * 2 + phase + idx * 0.35) * amp * w;
        const slowDrift = pseudoNoise(idx * 7.3 + noise + now * drift) * 0.45 * w;
        let y = p.y + wave + slowDrift;
        if (y < 1) y = 1;
        if (y > viewBoxHeight - 1) y = viewBoxHeight - 1;
        return { x: p.x, y };
      });
      lineRef.current?.setAttribute("d", toLinePath(pts));
      fillRef.current?.setAttribute("d", toFillPath(pts, viewBoxHeight));
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, [animate, basePts, viewBoxHeight]);

  return (
    <svg
      className={className}
      preserveAspectRatio="none"
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
    >
      <path
        ref={fillRef}
        d={initialFill}
        fill={stroke}
        fillOpacity={fillOpacity}
      />
      <path
        ref={lineRef}
        d={initialLine}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}
