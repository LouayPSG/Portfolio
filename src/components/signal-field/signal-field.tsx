"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type SignalFieldProps = {
  className?: string;
};

type SignalNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  blue: boolean;
};

type Pulse = {
  from: number;
  to: number;
  progress: number;
  speed: number;
};

const LIME = "197, 244, 103";
const BLUE = "100, 139, 255";
const LINK_DISTANCE = 138;
const POINTER_DISTANCE = 160;
const FRAME_INTERVAL = 32;

function nodeCount(width: number, height: number) {
  return Math.round(Math.min(88, Math.max(34, (width * height) / 21000)));
}

export function SignalField({ className }: SignalFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let nodes: SignalNode[] = [];
    let pulses: Pulse[] = [];
    let frame = 0;
    let visible = true;
    let lastFrame = 0;
    const pointer = { x: 0, y: 0, active: false };

    const newPulse = (): Pulse => {
      const from = Math.floor(Math.random() * nodes.length);
      let to = Math.floor(Math.random() * nodes.length);
      let attempts = 0;
      while (to === from && attempts < 12) {
        to = Math.floor(Math.random() * nodes.length);
        attempts += 1;
      }
      return { from, to, progress: Math.random(), speed: 30 + Math.random() * 45 };
    };

    const seed = () => {
      nodes = Array.from({ length: nodeCount(width, height) }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        radius: 0.9 + Math.random() * 1.1,
        blue: index % 5 === 0,
      }));

      pulses = Array.from({ length: 6 }, newPulse);
    };

    const paint = (dt: number, time: number) => {
      context.clearRect(0, 0, width, height);

      if (dt > 0 && !motionQuery.matches) {
        for (const node of nodes) {
          node.x += node.vx * dt;
          node.y += node.vy * dt;
          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      const positions = nodes.map((node) => {
        let offsetX = 0;
        let offsetY = 0;

        if (pointer.active) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0.001 && distance < POINTER_DISTANCE) {
            const push = (1 - distance / POINTER_DISTANCE) * 16;
            offsetX = (dx / distance) * push;
            offsetY = (dy / distance) * push;
          }
        }

        return { x: node.x + offsetX, y: node.y + offsetY };
      });

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = positions[i];
          const b = positions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distanceSquared = dx * dx + dy * dy;

          if (distanceSquared > LINK_DISTANCE * LINK_DISTANCE) continue;

          const distance = Math.sqrt(distanceSquared);
          const alpha = (1 - distance / LINK_DISTANCE) * 0.14;
          const color = nodes[i].blue || nodes[j].blue ? BLUE : LIME;

          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      }

      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];
        const position = positions[index];
        const color = node.blue ? BLUE : LIME;
        const twinkle = 0.42 + 0.18 * Math.sin(time / 900 + index);
        const emphasis = index % 11 === 0 ? 1.7 : 1;

        context.beginPath();
        context.arc(position.x, position.y, node.radius * emphasis, 0, Math.PI * 2);
        context.fillStyle = `rgba(${color}, ${twinkle.toFixed(3)})`;
        context.fill();

        if (index % 11 === 0) {
          context.beginPath();
          context.arc(position.x, position.y, node.radius * 4, 0, Math.PI * 2);
          context.fillStyle = `rgba(${color}, 0.05)`;
          context.fill();
        }
      }

      for (const pulse of pulses) {
        const from = positions[pulse.from];
        const to = positions[pulse.to];
        if (!from || !to) continue;

        if (dt > 0 && !motionQuery.matches) {
          const distance = Math.hypot(to.x - from.x, to.y - from.y);
          pulse.progress += (pulse.speed * dt) / Math.max(distance, 1);
          if (pulse.progress >= 1) {
            Object.assign(pulse, newPulse());
          }
        }

        const x = from.x + (to.x - from.x) * pulse.progress;
        const y = from.y + (to.y - from.y) * pulse.progress;

        context.beginPath();
        context.arc(x, y, 1.5, 0, Math.PI * 2);
        context.fillStyle = `rgba(${LIME}, 0.85)`;
        context.fill();

        context.beginPath();
        context.arc(x, y, 5, 0, Math.PI * 2);
        context.fillStyle = `rgba(${LIME}, 0.12)`;
        context.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      paint(0, 0);
    };

    const loop = (time: number) => {
      if (!visible) return;
      if (time - lastFrame >= FRAME_INTERVAL) {
        const dt = Math.min((time - lastFrame) / 1000, 0.1);
        lastFrame = time;
        paint(dt, time);
      }
      frame = window.requestAnimationFrame(loop);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      lastFrame = 0;
      frame = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else window.cancelAnimationFrame(frame);
      },
      { rootMargin: "100px" },
    );

    resize();
    observer.observe(canvas);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const onMotionChange = () => {
      window.cancelAnimationFrame(frame);
      paint(0, 0);
      if (!motionQuery.matches && visible) start();
    };

    let hero: HTMLElement | null = null;
    if (finePointer) {
      hero = canvas.parentElement;
      hero?.addEventListener("pointermove", onPointerMove, { passive: true });
      hero?.addEventListener("pointerleave", onPointerLeave);
    }

    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      hero?.removeEventListener("pointermove", onPointerMove);
      hero?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    />
  );
}
