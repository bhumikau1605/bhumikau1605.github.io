import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import moreProjects from "../data/moreProjects";
import projects from "../data/projects";

const facts = [
  { value: 9.246, decimals: 3, label: "CGPA at BMS College of Engineering", color: "#E5FF4F", tilt: -2 },
  { value: projects.length + moreProjects.length, label: "projects built, and counting", color: "#FF702E", tilt: 1.5 },
  { value: 2, label: "apps run live at my college fest, UTSAV 2026", color: "#B99AFF", tilt: -1 },
  { value: 5, label: "languages I speak (not counting code)", color: "#FFF9F1", tilt: 2 },
];

function CountUp({ value, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || reduceMotion) return undefined;
    const controls = animate(0, value, {
      duration: 1.3,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = latest.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, decimals]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

export function QuickFacts() {
  return (
    <ul className="relative z-10 mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {facts.map(({ value, decimals, label, color, tilt }, i) => (
        <motion.li
          key={label}
          initial={{ opacity: 0, y: 40, rotate: tilt * 5 }}
          whileInView={{ opacity: 1, y: 0, rotate: tilt }}
          whileHover={{ y: -8, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 240, damping: 18, delay: i * 0.07 }}
          className="rounded-2xl border-2 border-[#171717] p-4 shadow-[5px_5px_0px_#171717] sm:p-6"
          style={{ backgroundColor: color }}
        >
          <span className="block text-4xl font-black tabular-nums tracking-[-0.06em] sm:text-5xl">
            <CountUp value={value} decimals={decimals} />
          </span>
          <span className="mt-2 block text-sm font-semibold leading-snug">{label}</span>
        </motion.li>
      ))}
    </ul>
  );
}
