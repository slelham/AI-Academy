"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type Point = { x: number; y: number; label: 0 | 1 };

export function MLPlaygroundDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [points, setPoints] = useState<Point[]>([]);
  const [label, setLabel] = useState<0 | 1>(0);
  const [trained, setTrained] = useState(false);
  const [accuracy, setAccuracy] = useState<number | null>(null);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Decision boundary visualization (simple linear separator)
    if (trained && points.length >= 2) {
      const class0 = points.filter((p) => p.label === 0);
      const class1 = points.filter((p) => p.label === 1);
      if (class0.length && class1.length) {
        const cx0 = class0.reduce((s, p) => s + p.x, 0) / class0.length;
        const cy0 = class0.reduce((s, p) => s + p.y, 0) / class0.length;
        const cx1 = class1.reduce((s, p) => s + p.x, 0) / class1.length;
        const cy1 = class1.reduce((s, p) => s + p.y, 0) / class1.length;
        const mx = (cx0 + cx1) / 2;
        const my = (cy0 + cy1) / 2;
        const dx = cx1 - cx0;
        const dy = cy1 - cy0;
        ctx.strokeStyle = "rgba(99, 102, 241, 0.5)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (Math.abs(dx) < 0.01) {
          ctx.moveTo(mx, 0);
          ctx.lineTo(mx, h);
        } else {
          const slope = -dx / (dy || 0.001);
          ctx.moveTo(0, my - slope * mx);
          ctx.lineTo(w, my + slope * (w - mx));
        }
        ctx.stroke();
      }
    }

    points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = p.label === 0 ? "#6366f1" : "#f472b6";
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  };

  useEffect(() => {
    draw();
  }, [points, trained]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    setPoints((prev) => [...prev, { x, y, label }]);
    setTrained(false);
    setAccuracy(null);
  };

  const train = async () => {
    if (points.length < 4) return;
    // Optional: light TensorFlow.js touch — dynamic import for bundle size
    try {
      await import("@tensorflow/tfjs");
    } catch {
      /* static fallback works without TF */
    }
    const class0 = points.filter((p) => p.label === 0);
    const class1 = points.filter((p) => p.label === 1);
    if (!class0.length || !class1.length) return;

    const cx0 = class0.reduce((s, p) => s + p.x, 0) / class0.length;
    const cy0 = class0.reduce((s, p) => s + p.y, 0) / class0.length;
    const cx1 = class1.reduce((s, p) => s + p.x, 0) / class1.length;
    const cy1 = class1.reduce((s, p) => s + p.y, 0) / class1.length;

    let correct = 0;
    points.forEach((p) => {
      const d0 = Math.hypot(p.x - cx0, p.y - cy0);
      const d1 = Math.hypot(p.x - cx1, p.y - cy1);
      const pred = d0 < d1 ? 0 : 1;
      if (pred === p.label) correct++;
    });
    setAccuracy(Math.round((correct / points.length) * 100));
    setTrained(true);
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      <div className="border-b border-[var(--border)] px-4 py-2 text-sm font-medium">
        ML Classification Playground
      </div>
      <div className="p-4 space-y-3">
        <div className="flex gap-2 flex-wrap">
          <Button
            size="sm"
            variant={label === 0 ? "default" : "outline"}
            onClick={() => setLabel(0)}
          >
            Class A (blue)
          </Button>
          <Button
            size="sm"
            variant={label === 1 ? "default" : "outline"}
            onClick={() => setLabel(1)}
          >
            Class B (pink)
          </Button>
          <Button size="sm" variant="secondary" onClick={() => { setPoints([]); setTrained(false); setAccuracy(null); }}>
            Clear
          </Button>
          <Button size="sm" onClick={train} disabled={points.length < 4}>
            Train (nearest centroid)
          </Button>
        </div>
        <canvas
          ref={canvasRef}
          width={400}
          height={280}
          className="w-full rounded-lg border border-[var(--border)] cursor-crosshair bg-[var(--muted)]/50"
          onClick={handleClick}
          aria-label="Click to add training points"
        />
        <p className="text-xs text-[var(--muted-foreground)]">
          Click to place points. Add at least 2 per class, then train. Purple line = mock decision boundary.
          {accuracy !== null && (
            <span className="block mt-1 font-medium text-[var(--foreground)]">
              Training accuracy: {accuracy}%
            </span>
          )}
        </p>
      </div>
    </div>
  );
}