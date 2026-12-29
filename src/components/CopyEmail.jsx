import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { launchConfetti } from "../utils/confetti";

export function CopyEmail({ email }) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        launchConfetti(rect.left + rect.width / 2, rect.top);
      }
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#F8F1E5]/40 px-4 py-2.5 text-sm font-bold text-[#F8F1E5] transition duration-200 hover:-rotate-1 hover:border-[#E5FF4F] hover:text-[#E5FF4F] sm:col-span-2 lg:col-span-1"
    >
      {status === "copied" ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">
        {status === "copied"
          ? "Copied! Talk soon ♡"
          : status === "failed"
            ? "Couldn't copy, sorry"
            : "Copy my email instead"}
      </span>
    </button>
  );
}
