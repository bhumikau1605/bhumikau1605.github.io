import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import moreProjects from "../data/moreProjects";

const FILTERS = ["All", "AI", "Data"];
const TILTS = [-2, 1.4, -1, 2.2, 1.6, -1.8, 2, -1.2];
const TAPES = ["#FF702E", "#B99AFF", "#E5FF4F"];

export function MoreBuilds() {
  const [filter, setFilter] = useState("All");
  const listRef = useRef(null);
  const shown = moreProjects.filter(({ kind }) => filter === "All" || kind === filter);

  return (
    <section
      id="more"
      aria-labelledby="more-heading"
      className="relative overflow-hidden bg-[#F8F1E5] pb-24 pt-4 text-[#171717]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 px-5 sm:px-10 md:flex-row md:items-end">
          <h2 id="more-heading" className="text-4xl font-black leading-none tracking-[-0.05em] sm:text-6xl">
            Wait, there’s <span className="font-['Kalam'] italic text-[#FF702E]">more!</span>
          </h2>

          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => {
                  setFilter(name);
                  listRef.current?.scrollTo({ left: 0 });
                }}
                className="relative rounded-full border-2 border-[#171717] px-4 py-2 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                {filter === name && (
                  <motion.span
                    layoutId="more-filter"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E5FF4F]"
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* A swipeable row on phones, a wall of snapshots on bigger screens. */}
        <ul
          ref={listRef}
          className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-6 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-x-7 sm:gap-y-10 sm:overflow-visible sm:px-10 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project) => {
              const index = moreProjects.indexOf(project);
              return (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.7, rotate: TILTS[index] * 5 }}
                  animate={{ opacity: 1, scale: 1, rotate: TILTS[index] }}
                  exit={{ opacity: 0, scale: 0.7, rotate: TILTS[index] * -5 }}
                  whileHover={{ y: -10, rotate: 0, zIndex: 5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="relative flex w-[78vw] max-w-80 shrink-0 snap-center flex-col border-2 border-[#171717] bg-[#FFF9F1] p-3 pb-4 shadow-[5px_6px_0px_#171717] sm:w-auto sm:max-w-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-3.5 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 opacity-90"
                    style={{ backgroundColor: TAPES[index % TAPES.length] }}
                  />
                  <div className="relative overflow-hidden border-2 border-[#171717]">
                    <img
                      src={`/projects/more/${project.id}.webp`}
                      alt={`${project.title} screenshot`}
                      width="800"
                      height="500"
                      loading="lazy"
                      className="block aspect-[8/5] w-full object-cover"
                    />
                    {project.badge && (
                      <span className="absolute bottom-2 right-2 rotate-[-4deg] border-2 border-[#171717] bg-[#E5FF4F] px-2 py-0.5 text-xs font-bold">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-2xl font-black leading-none">{project.title}</h3>
                  <p className="mt-1.5 font-['Kalam'] text-base leading-tight text-[#B43C08]">{project.role}</p>
                  <p className="mb-3 mt-2.5 text-sm leading-relaxed text-[#514A43]">{project.description}</p>
                  <p className="mt-auto font-mono text-[11px] font-bold text-[#65574E]">{project.tech.join(" + ")}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#171717] px-3.5 py-2 text-xs font-bold text-[#F8F1E5] transition duration-200 hover:bg-[#FF702E] hover:text-[#171717]"
                      >
                        Try it <ArrowUpRight size={14} />
                      </a>
                    )}
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} code on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171717] px-3.5 py-2 text-xs font-bold transition duration-200 hover:bg-[#B99AFF]"
                    >
                      <FaGithub size={14} /> Code
                    </a>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
        <p className="px-5 font-['Kalam'] text-base italic text-[#65574E] sm:hidden">swipe for the rest →</p>
      </div>
    </section>
  );
}
