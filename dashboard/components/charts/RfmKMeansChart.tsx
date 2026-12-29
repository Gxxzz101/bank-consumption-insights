"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { RfmKMeansData } from "@/lib/types";
import { Button } from "@/components/ui/Button";

type Props = {
  data: RfmKMeansData;
};

type Vec3 = { x: number; y: number; z: number };

const DEFAULT_ROT_Y = 23;
const DEFAULT_ROT_X = 18;

function rotateY(p: Vec3, angle: number): Vec3 {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return { x: p.x * cos + p.z * sin, y: p.y, z: -p.x * sin + p.z * cos };
}

function rotateX(p: Vec3, angle: number): Vec3 {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return { x: p.x, y: p.y * cos - p.z * sin, z: p.y * sin + p.z * cos };
}

function project(
  p: Vec3,
  cx: number,
  cy: number,
  scale: number,
): { x: number; y: number; depth: number } {
  const perspective = 1 / (1 + p.z * 0.002);
  return {
    x: cx + p.x * scale * perspective,
    y: cy - p.y * scale * perspective,
    depth: p.z,
  };
}

export function RfmKMeansChart({ data }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const [rotY, setRotY] = useState(DEFAULT_ROT_Y);
  const [rotX, setRotX] = useState(DEFAULT_ROT_X);

  const colorMap = Object.fromEntries(
    data.clusters.map((c) => [c.id, c.color]),
  );

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    const w = container.clientWidth;
    const h = 380;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.52;
    const scale = Math.min(w, h) * 0.38;

    const axisLen = 55;
    const axes: { end: Vec3; color: string; label: string }[] = [
      { end: { x: axisLen, y: 0, z: 0 }, color: "#facc15", label: "Recency →" },
      { end: { x: 0, y: axisLen, z: 0 }, color: "#2d60ff", label: "Frequency →" },
      { end: { x: 0, y: 0, z: axisLen }, color: "#ff4b4b", label: "Monetary →" },
    ];

    const origin = rotateX(rotateY({ x: 0, y: 0, z: 0 }, rotY), rotX);
    const origin2d = project(origin, cx, cy, scale);

    axes.forEach(({ end, color, label }) => {
      const rotated = rotateX(rotateY(end, rotY), rotX);
      const tip = project(rotated, cx, cy, scale);

      ctx.beginPath();
      ctx.moveTo(origin2d.x, origin2d.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.font = "600 12px Inter, system-ui, sans-serif";
      ctx.fillText(label, tip.x + 6, tip.y + 4);
    });

    const projected = data.points
      .map((pt) => {
        const pos = rotateX(
          rotateY(
            {
              x: (pt.recency - 50) * 1.1,
              y: (pt.frequency - 50) * 1.1,
              z: (pt.monetary - 50) * 1.1,
            },
            rotY,
          ),
          rotX,
        );
        const screen = project(pos, cx, cy, scale);
        return { ...screen, color: colorMap[pt.cluster] };
      })
      .sort((a, b) => a.depth - b.depth);

    projected.forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.6)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    ctx.fillStyle = "#718ebf";
    ctx.font = "11px Inter, system-ui, sans-serif";
    ctx.fillText("0", origin2d.x - 12, origin2d.y + 14);
  }, [data, rotX, rotY, colorMap]);

  useEffect(() => {
    draw();
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [draw]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setRotY((v) => v + dx * 0.5);
    setRotX((v) => Math.max(-60, Math.min(60, v - dy * 0.3)));
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const resetView = () => {
    setRotY(DEFAULT_ROT_Y);
    setRotX(DEFAULT_ROT_X);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          {data.clusters.map((cluster) => (
            <div key={cluster.id} className="flex items-center gap-2 text-sm">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: cluster.color }}
              />
              <span className="text-[#718ebf]">{cluster.name}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#2d60ff]">
            3D Visualization
          </span>
          <Button
            variant="ghost"
            className="gap-2 px-3 py-2 text-xs"
            onClick={resetView}
          >
            <RotateCcw className="h-4 w-4" />
            Reset View
          </Button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative cursor-grab overflow-hidden rounded-xl border border-[#e5e7eb] bg-gradient-to-br from-[#fafbfc] to-[#f0f4f8] active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <canvas ref={canvasRef} className="block w-full touch-none" />
      </div>

      <div className="flex items-center gap-4">
        <label className="text-sm text-[#718ebf]">Rotate</label>
        <input
          type="range"
          min={0}
          max={360}
          value={Math.round(((rotY % 360) + 360) % 360)}
          onChange={(e) => setRotY(Number(e.target.value))}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#e5e7eb] accent-[#2d60ff]"
        />
        <span className="min-w-[3rem] text-sm font-medium text-[#343c6a]">
          {Math.round(((rotY % 360) + 360) % 360)}°
        </span>
      </div>
    </div>
  );
}
