import { createContext, useContext } from "react";

export const PageWipeContext = createContext(null);

// go(path, { color, textColor, label, x, y })
export function usePageWipe() {
  return useContext(PageWipeContext);
}
