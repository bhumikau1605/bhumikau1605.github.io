import { useEffect, useRef, useState } from "react";
import { Download, Eraser } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const WIDTH = 1400;
const HEIGHT = 520;
const PAPER = "#FFF9F1";
const PENS = [
  { name: "Orange", value: "#FF702E" },
  { name: "Lilac", value: "#B99AFF" },
  { name: "Lime", value: "#C8E600" },
  { name: "Black", value: "#171717" },
];
const STAMPS = ["♥", "✳", "★", "✿"];

export function DoodlePad() {
  const canvasRef = useRef(null);
  const stroke = useRef(null);
  const stampIndex = useRef(0);
  const [color, setColor] = useState(PENS[0].value);
  const [hasDoodle, setHasDoodle] = useState(false);

  const clear = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    setHasDoodle(false);
  };

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }, []);

  // The canvas is a fixed size that CSS scales, so resizing never wipes a drawing.
  const locate = (event) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const scale = Math.max(rect.width / WIDTH, rect.height / HEIGHT);
    return {
      x: WIDTH / 2 + (event.clientX - rect.left - rect.width / 2) / scale,
      y: HEIGHT / 2 + (event.clientY - rect.top - rect.height / 2) / scale,
      scale,
    };
  };

  const start = (event) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    stroke.current = { ...locate(event), moved: false };
    setHasDoodle(true);
  };

  const move = (event) => {
    const from = stroke.current;
    if (!from) return;
    const to = locate(event);
    if (!from.moved && Math.hypot(to.x - from.x, to.y - from.y) * to.scale < 4) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.strokeStyle = color;
    ctx.lineWidth = 7 / to.scale;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    stroke.current = { ...to, moved: true };
  };

  // A tap without dragging leaves a stamp.
  const end = () => {
    const from = stroke.current;
    stroke.current = null;
    if (!from || from.moved) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.save();
    ctx.translate(from.x, from.y);
    ctx.rotate(Math.random() * 0.8 - 0.4);
    ctx.fillStyle = color;
    ctx.font = `${46 / from.scale}px "Segoe UI Symbol", "Apple Symbols", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(STAMPS[stampIndex.current % STAMPS.length], 0, 0);
    ctx.restore();
    stampIndex.current += 1;
  };

  const save = () => {
    const link = document.createElement("a");
    link.download = "my-doodle.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <section id="doodle" aria-label="Doodle pad" className="relative bg-[#F8F1E5] px-5 pb-24 text-[#171717] sm:px-10">
      <ScrollReveal className="mx-auto max-w-5xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-black leading-none tracking-[-0.05em] sm:text-5xl">
            Your turn. <span className="font-['Kalam'] italic text-[#FF702E]">Doodle!</span>
          </h2>
          <div className="flex items-center gap-2">
            {PENS.map(({ name, value }) => (
              <button
                key={value}
                type="button"
                onClick={() => setColor(value)}
                aria-label={`${name} pen`}
                aria-pressed={color === value}
                className={`h-10 w-10 rounded-full border-2 border-[#171717] transition duration-200 hover:scale-110 ${
                  color === value ? "-translate-y-1 shadow-[3px_3px_0px_#171717]" : ""
                }`}
                style={{ backgroundColor: value }}
              />
            ))}
            <button
              type="button"
              onClick={clear}
              disabled={!hasDoodle}
              aria-label="Clear the doodle"
              className="ml-2 grid h-10 w-10 place-items-center rounded-full border-2 border-[#171717] transition duration-200 hover:-rotate-12 hover:bg-[#E5FF4F] disabled:opacity-40"
            >
              <Eraser size={18} />
            </button>
            <button
              type="button"
              onClick={save}
              disabled={!hasDoodle}
              aria-label="Download the doodle"
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#171717] transition duration-200 hover:rotate-12 hover:bg-[#E5FF4F] disabled:opacity-40"
            >
              <Download size={18} />
            </button>
          </div>
        </div>

        <div data-no-burst className="relative -rotate-1 overflow-hidden rounded-[24px] border-2 border-[#171717] bg-[#FFF9F1] shadow-[6px_7px_0px_#171717]">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            role="img"
            aria-label="Blank paper to draw on with a mouse or finger"
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={() => {
              stroke.current = null;
            }}
            className="block h-60 w-full cursor-crosshair touch-none object-cover sm:h-[340px]"
          />
          {!hasDoodle && (
            <p className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center font-['Kalam'] text-xl italic text-[#716858] sm:text-2xl">
              drag to draw, tap to stamp ♡
            </p>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
