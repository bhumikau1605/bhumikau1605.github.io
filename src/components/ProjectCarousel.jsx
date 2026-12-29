import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import projects from "../data/projects";
import { usePageWipe } from "../context/pageWipe";
import { ProjectPreview } from "./ProjectPreview";
import { WipeLink } from "./WipeLink";

const COUNT = projects.length;
const FLY_MS = 300;

// How each card sits in the pile, from the top card down.
const PILE = [
  { x: 0, y: 0, rotate: 0, scale: 1 },
  { x: 14, y: 14, rotate: 2.6, scale: 0.985 },
  { x: -14, y: 20, rotate: -2.8, scale: 0.97 },
  { x: 8, y: 26, rotate: 1.4, scale: 0.955 },
  { x: 0, y: 26, rotate: 0, scale: 0.94 },
];

export default function ProjectCarousel() {
  const [active, setActive] = useState(0);
  // The card currently in the air: { index, side, onTop }
  const [flying, setFlying] = useState(null);
  const timer = useRef(null);
  const dragged = useRef(false);
  const go = usePageWipe();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Throw the top card off the pile; it slides back in underneath.
  const throwTo = (target, side = -1) => {
    if (flying || target === active) return;
    setFlying({ index: active, side, onTop: true });
    setActive(target);
    timer.current = window.setTimeout(() => setFlying(null), FLY_MS);
  };

  const next = (side = -1) => throwTo((active + 1) % COUNT, side);

  // Pull the bottom card out and drop it back on top.
  const previous = () => {
    if (flying) return;
    const target = (active - 1 + COUNT) % COUNT;
    setFlying({ index: target, side: -1, onTop: false });
    timer.current = window.setTimeout(() => {
      setActive(target);
      setFlying(null);
    }, FLY_MS);
  };

  const openProject = (project, event) => {
    go(`/projects/${project.id}`, {
      color: project.color,
      textColor: project.textColor,
      label: project.title,
      x: event.clientX,
      y: event.clientY,
    });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F8F1E5] px-5 py-20 text-[#171717] sm:px-10 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-24 h-48 w-48 rotate-12 rounded-full border-[24px] border-[#B99AFF]/35"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.3em]">
              A little bit of everything <span className="text-[#FF702E]">✳</span>
            </p>
            <h2 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
              Selected
              <br />
              <span className="relative inline-block text-[#FF702E]">
                work.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 -z-10 h-3 w-full -rotate-2 bg-[#E5FF4F]"
                />
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-base leading-relaxed text-black/65 md:text-right">
            Web apps, mobile experiences, simulations, and playful experiments.
            <span className="mt-2 block font-['Kalam'] text-lg italic text-[#C2410C]">
              go on, fling a card ↓
            </span>
          </p>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Projects"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") next();
            if (event.key === "ArrowLeft") previous();
          }}
        >
          <div className="relative mx-auto h-[570px] max-w-5xl md:h-[460px]">
            {projects.map((project, index) => {
              const position = (index - active + COUNT) % COUNT;
              const isTop = position === 0;
              const isFlying = flying?.index === index;
              const pose = isFlying
                ? { x: `${flying.side * 108}%`, y: -20, rotate: flying.side * 10, scale: 1 }
                : PILE[position] ?? PILE[PILE.length - 1];

              return (
                <motion.article
                  key={project.id}
                  initial={false}
                  animate={pose}
                  transition={
                    isFlying
                      ? { duration: FLY_MS / 1000, ease: [0.3, 0, 0.6, 1] }
                      : { type: "spring", stiffness: 210, damping: 21 }
                  }
                  whileHover={isTop && !flying ? { y: -8, rotate: -0.8 } : undefined}
                  drag={isTop && !flying ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.85}
                  onPointerDown={() => {
                    dragged.current = false;
                  }}
                  onDragStart={() => {
                    dragged.current = true;
                  }}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) {
                      next(Math.sign(info.offset.x) || -1);
                    }
                  }}
                  onClickCapture={(event) => {
                    // Letting go of a drag shouldn't open the project.
                    if (dragged.current) {
                      event.preventDefault();
                      event.stopPropagation();
                    }
                  }}
                  onClick={(event) => {
                    if (isTop && !event.defaultPrevented) openProject(project, event);
                  }}
                  inert={!isTop}
                  className="absolute inset-0 grid cursor-pointer select-none grid-rows-[210px_1fr] gap-5 rounded-[28px] border-2 border-[#171717] p-5 active:cursor-grabbing md:grid-cols-[1fr_1.15fr] md:grid-rows-1 md:gap-9 md:rounded-[36px] md:p-9"
                  style={{
                    backgroundColor: project.color,
                    color: project.textColor,
                    // The black card needs a coloured edge to stand out in the pile.
                    boxShadow: `6px 7px 0 ${project.color === "#171717" ? "#FF702E" : "#171717"}`,
                    zIndex: isFlying ? (flying.onTop ? COUNT + 1 : 0) : COUNT - position,
                  }}
                >
                  <div className="min-h-0 md:order-2">
                    <ProjectPreview project={project} />
                  </div>

                  <div className="flex min-h-0 flex-col items-start">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] sm:text-xs">
                      {project.number} / {project.category}
                    </p>
                    <h3
                      className="mt-2 text-3xl font-black leading-none tracking-[-0.05em] sm:text-4xl md:mt-5 md:text-5xl"
                      style={{ color: project.textColor }}
                    >
                      {project.title}
                    </h3>
                    {project.role && (
                      <span className="mt-3 -rotate-2 border-2 border-[#171717] bg-[#F8F1E5] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#171717]">
                        {project.role} ♡
                      </span>
                    )}
                    <p className="mt-3 text-sm leading-snug opacity-80 md:mt-4 md:text-base">
                      {project.shortDescription}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5 md:mt-5">
                      {(project.highlights ?? project.tech).slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-current/35 px-2.5 py-1 text-[11px] font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <WipeLink
                      to={`/projects/${project.id}`}
                      color={project.color}
                      textColor={project.textColor}
                      label={project.title}
                      draggable={false}
                      onClick={(event) => event.stopPropagation()}
                      className="mt-auto inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-transform duration-200 hover:-rotate-2 hover:scale-105"
                      style={{
                        backgroundColor: project.textColor,
                        color: project.color,
                      }}
                    >
                      Take a peek <ArrowUpRight size={17} />
                    </WipeLink>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mx-auto mt-16 flex max-w-5xl flex-col-reverse items-center justify-between gap-6 md:flex-row">
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {projects.map((project, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => throwTo(index)}
                    aria-current={isActive ? "true" : undefined}
                    className={`rounded-full border-2 border-[#171717] px-3.5 py-2 text-xs font-bold transition duration-300 hover:-translate-y-0.5 ${
                      isActive ? "-rotate-2 shadow-[3px_3px_0px_#171717]" : ""
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: project.color, color: project.textColor }
                        : undefined
                    }
                  >
                    {project.title}
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous project"
                className="rounded-full border-2 border-[#171717] p-3 transition duration-200 hover:-rotate-12 hover:bg-[#E5FF4F] active:scale-90"
              >
                <ArrowLeft size={19} />
              </button>
              <button
                type="button"
                onClick={() => next()}
                aria-label="Next project"
                className="rounded-full border-2 border-[#171717] bg-[#171717] p-3 text-[#F8F1E5] transition duration-200 hover:rotate-12 hover:bg-[#FF702E] hover:text-[#171717] active:scale-90"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
