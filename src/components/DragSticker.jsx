import { motion } from "motion/react";

// Position it with className; peel it off and drop it anywhere.
export function DragSticker({ children, className = "" }) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      whileHover={{ scale: 1.06 }}
      whileDrag={{ scale: 1.14, rotate: 6 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      className={`cursor-grab select-none active:cursor-grabbing ${className}`}
    >
      {children}
    </motion.div>
  );
}
