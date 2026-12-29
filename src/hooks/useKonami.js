import { useEffect, useCallback, useRef } from "react";

export function useKonami(onTrigger) {
  const pressed = useRef([]);

  const handler = useCallback(
    (e) => {
      const key = e.key.toLowerCase();
      pressed.current = [...pressed.current, key].slice(-10);

      const konami =
        "arrowup,arrowup,arrowdown,arrowdown,arrowleft,arrowright,arrowleft,arrowright,b,a";

      if (pressed.current.join(",") === konami) {
        onTrigger();
        pressed.current = [];
      }
    },
    [onTrigger]
  );

  useEffect(() => {
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handler]);
}
