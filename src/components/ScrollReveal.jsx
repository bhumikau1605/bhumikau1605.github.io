import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";

export function ScrollReveal({ children, className = "", delay = 0, amount = 0.15 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: amount }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [amount]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotate: -3 }}
      animate={visible ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 40, rotate: -3 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
