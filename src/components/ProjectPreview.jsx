import { motion } from "motion/react";

function ManpowerArt() {
  const bars = [45, 78, 58, 92, 66];
  return (
    <div className="relative flex h-full items-end justify-center gap-[4%] overflow-hidden bg-[#F8F1E5] px-[9%] pt-10 text-[#171717]">
      {bars.map((height, i) => (
        <motion.div
          key={height}
          animate={{ height: [`${height}%`, `${bars[(i + 2) % 5]}%`, `${height}%`] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
          className="relative flex-1 rounded-t-xl border-2 border-b-0 border-[#171717]"
          style={{ backgroundColor: ["#E5FF4F", "#B99AFF", "#FF702E"][i % 3] }}
        >
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-2xl md:-top-10 md:text-3xl">👷</span>
        </motion.div>
      ))}
    </div>
  );
}

export function ProjectPreview({ project }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#171717] bg-[#E9DFCE] shadow-[5px_5px_0px_rgba(23,23,23,0.9)]">
      <div className="flex shrink-0 items-center gap-1.5 border-b-2 border-[#171717] px-3 py-2">
        <i className="h-2.5 w-2.5 rounded-full border border-[#171717] bg-[#FF702E]" />
        <i className="h-2.5 w-2.5 rounded-full border border-[#171717] bg-[#E5FF4F]" />
        <i className="h-2.5 w-2.5 rounded-full border border-[#171717] bg-[#B99AFF]" />
      </div>
      <div className="min-h-0 flex-1">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            draggable={false}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <ManpowerArt />
        )}
      </div>
    </div>
  );
}
