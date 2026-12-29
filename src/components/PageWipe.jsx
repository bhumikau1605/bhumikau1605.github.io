import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { PageWipeContext } from "../context/pageWipe";

const EASE = [0.76, 0, 0.24, 1];

// A splash of colour grows from wherever you clicked, the page changes behind
// it, then the colour lifts away like a sheet of paper.
export function PageWipeProvider({ children }) {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [wipe, setWipe] = useState(null);

  const go = useCallback(
    (to, options = {}) => {
      if (reduceMotion) {
        navigate(to);
        return;
      }
      setWipe(
        (current) =>
          current ?? {
            to,
            phase: "cover",
            color: options.color ?? "#FF702E",
            textColor: options.textColor ?? "#171717",
            label: options.label ?? "",
            x: options.x ?? window.innerWidth / 2,
            y: options.y ?? window.innerHeight / 2,
          }
      );
    },
    [navigate, reduceMotion]
  );

  const handleDone = () => {
    if (wipe.phase === "cover") {
      navigate(wipe.to);
      setWipe({ ...wipe, phase: "reveal" });
    } else {
      setWipe(null);
    }
  };

  const covering = wipe?.phase === "cover";
  const layer = (delay) => ({
    initial: { clipPath: `circle(0% at ${wipe.x}px ${wipe.y}px)`, y: "0%" },
    animate: covering
      ? { clipPath: `circle(150% at ${wipe.x}px ${wipe.y}px)`, y: "0%" }
      : { clipPath: `circle(150% at ${wipe.x}px ${wipe.y}px)`, y: "-101%" },
    transition: { duration: covering ? 0.6 : 0.65, delay, ease: EASE },
  });

  return (
    <PageWipeContext.Provider value={go}>
      {children}
      {wipe && (
        <div className="fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
          <motion.div
            {...layer(covering ? 0 : 0.18)}
            onAnimationComplete={covering ? undefined : handleDone}
            className="absolute inset-0 bg-[#171717]"
          />
          <motion.div
            {...layer(covering ? 0.1 : 0.08)}
            onAnimationComplete={covering ? handleDone : undefined}
            className="absolute inset-0 grid place-items-center px-6"
            style={{ backgroundColor: wipe.color, color: wipe.textColor }}
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, rotate: -3, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.25 }}
              className="text-center text-5xl font-black tracking-[-0.06em] sm:text-7xl"
            >
              {wipe.label}
              <motion.span
                className="ml-3 inline-block"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              >
                ✳
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      )}
    </PageWipeContext.Provider>
  );
}
