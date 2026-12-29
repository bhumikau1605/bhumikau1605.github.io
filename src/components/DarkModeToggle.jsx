import { useTheme } from "../context/useTheme";
import { Sun, Moon } from "lucide-react";

export function DarkModeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="rounded-full p-2 transition-colors duration-300 hover:bg-[#171717]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF702E]"
    >
      {theme === "light" ? (
        <Moon size={18} className="text-[#171717]" />
      ) : (
        <Sun size={18} className="text-[#F8F1E5]" />
      )}
    </button>
  );
}
