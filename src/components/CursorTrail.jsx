import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { getTrailMode } from "../utils/trailMode";

const COLORS = ["#FF702E", "#B99AFF", "#E5FF4F"];
const SPACING = 26; // pixels the mouse travels between shapes

function sparkle(ctx, r) {
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0);
  ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r);
  ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0);
  ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r);
}

function heart(ctx, r) {
  ctx.moveTo(0, r * 0.85);
  ctx.bezierCurveTo(-r * 1.5, -r * 0.2, -r * 0.75, -r * 1.15, 0, -r * 0.4);
  ctx.bezierCurveTo(r * 0.75, -r * 1.15, r * 1.5, -r * 0.2, 0, r * 0.85);
}

function bubble(ctx, r) {
  ctx.arc(0, 0, r * 0.75, 0, Math.PI * 2);
}

const SHAPES = { sparkles: sparkle, hearts: heart, bubbles: bubble };

// Drawn on one canvas, outside React, so moving the mouse never re-renders the page.
export function CursorTrail() {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let bits = [];
    let last = null;
    let frame = 0;
    let previousTime = 0;
    let count = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now) => {
      const dt = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      bits = bits.filter((bit) => (bit.age += dt) < bit.life);

      for (const bit of bits) {
        bit.vy += 260 * dt;
        bit.x += bit.vx * dt;
        bit.y += bit.vy * dt;
        bit.angle += bit.spin * dt;
        const t = bit.age / bit.life;
        // Pop in quickly, then shrink away.
        const scale = t < 0.15 ? t / 0.15 : 1 - ((t - 0.15) / 0.85) ** 2;
        ctx.save();
        ctx.translate(bit.x, bit.y);
        ctx.rotate(bit.angle);
        ctx.scale(scale, scale);
        ctx.beginPath();
        bit.shape(ctx, bit.size);
        ctx.closePath();
        ctx.fillStyle = bit.color;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#171717";
        ctx.stroke();
        ctx.restore();
      }
      frame = bits.length ? requestAnimationFrame(draw) : 0;
    };

    const add = (x, y, vx, vy, size, life) => {
      const shape = SHAPES[getTrailMode()];
      if (!shape) return;
      count += 1;
      bits.push({
        x, y, vx, vy, size, life, shape,
        age: 0,
        angle: Math.random() * 0.8 - 0.4,
        spin: Math.random() * 5 - 2.5,
        color: COLORS[count % COLORS.length],
      });
      if (bits.length > 90) bits.shift();
      if (!frame) {
        previousTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    const handleMove = (event) => {
      if (event.pointerType !== "mouse" || event.target.closest?.("[data-no-burst]")) return;
      const { clientX: x, clientY: y } = event;
      if (!last) last = { x, y };
      const distance = Math.hypot(x - last.x, y - last.y);
      if (distance < SPACING) return;
      const drift = Math.max(-60, Math.min(60, (x - last.x) * 1.2));
      add(x, y + 6, drift + Math.random() * 40 - 20, -40 - Math.random() * 40, 7 + Math.random() * 6, 0.75);
      last = { x, y };
    };

    const handleDown = (event) => {
      // The doodle pad draws its own marks.
      if (event.pointerType !== "mouse" || event.target.closest?.("[data-no-burst]")) return;
      for (let i = 0; i < 9; i += 1) {
        const angle = (i / 9) * Math.PI * 2 + Math.random() * 0.4;
        const speed = 130 + Math.random() * 90;
        add(event.clientX, event.clientY, Math.cos(angle) * speed, Math.sin(angle) * speed - 60, 6 + Math.random() * 6, 0.7);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] h-full w-full"
    />
  );
}
