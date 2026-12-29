
import { motion } from "motion/react";
import { DragSticker } from "./DragSticker";

export default function HeroPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-md md:max-w-lg">
      {/* Colourful graphic shapes behind the portrait */}
      <div className="absolute right-8 top-8 h-72 w-72 rounded-full bg-[#B99AFF] md:h-96 md:w-96" />

      <div className="absolute bottom-16 left-0 h-28 w-28 rotate-12 bg-[#E5FF4F]" />

      <motion.div
        initial={{ opacity: 0, y: 35, rotate: 5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10"
      >
        <img
          src="/bhumika-cutout.webp"
          alt="Bhumika, creative web developer"
          draggable={false}
          className="relative z-10 block h-auto w-full object-contain drop-shadow-[8px_8px_0px_#FF702E]"
        />

        {/* Floating scrapbook stickers */}
        <DragSticker className="absolute -left-3 top-16 z-20">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-8, 4, -8] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="border-2 border-black bg-[#E5FF4F] px-4 py-3 font-black text-black shadow-[4px_4px_0px_#171717]"
        >
          HELLO
          <br />
          HELLO 💓
        </motion.div>
        </DragSticker>

        <motion.span
          animate={{ y: [0, -8, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -right-1 top-10 z-20 text-6xl text-[#FF702E]"
          aria-hidden="true"
        >
          ✳
        </motion.span>

        <motion.span
          animate={{ rotate: [0, 12, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="absolute bottom-20 right-0 z-20 text-6xl text-[#B99AFF]"
          aria-hidden="true"
        >
          ✧
        </motion.span>
      </motion.div>
    </div>
  );
}
