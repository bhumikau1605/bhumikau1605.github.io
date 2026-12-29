import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { nextTrailMode, useTrailMode } from "../utils/trailMode";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Hello" },
];
const TRAIL_ICONS = { sparkles: "✦", hearts: "♥", bubbles: "●", off: "✕" };

// Floating menu that follows you down the page and shows where you are.
export function Dock() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("home");
  const trail = useTrailMode();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 260));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // These sections have no link of their own, so they count as "Work".
            setActive(["more", "doodle"].includes(entry.target.id) ? "projects" : entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    [...LINKS.map(({ id }) => id), "more", "doodle"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-40 h-1.5 origin-left bg-[#FF702E]"
      />
      <AnimatePresence>
        {visible && (
          <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3">
            <motion.nav
              aria-label="Quick navigation"
              initial={{ y: 90, rotate: -4 }}
              animate={{ y: 0, rotate: 0 }}
              exit={{ y: 90, rotate: 4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="pointer-events-auto flex items-center gap-1 rounded-full border-2 border-[#171717] bg-[#FFF9F1] p-1.5 text-sm font-bold text-[#171717] shadow-[4px_4px_0px_#171717]"
            >
              {LINKS.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className="relative rounded-full px-3.5 py-2.5 sm:px-4"
                >
                  {active === id && (
                    <motion.span
                      layoutId="dock-highlight"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#E5FF4F]"
                    />
                  )}
                  <span className="relative">{label}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={nextTrailMode}
                aria-label={`Mouse trail: ${trail}. Click to change`}
                title={`Mouse trail: ${trail}`}
                className="ml-1 hidden h-10 items-center gap-2 rounded-full border-2 border-[#171717] bg-[#B99AFF] px-3 transition duration-200 hover:-rotate-3 active:scale-90 [@media(hover:hover)_and_(pointer:fine)]:flex"
              >
                <motion.span
                  key={trail}
                  initial={{ scale: 0, rotate: -120 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 14 }}
                  aria-hidden="true"
                >
                  {TRAIL_ICONS[trail]}
                </motion.span>
                <span className="text-xs">trail</span>
              </button>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
