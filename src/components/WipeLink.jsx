import { Link } from "react-router-dom";
import { usePageWipe } from "../context/pageWipe";

// A normal link (open-in-new-tab still works) that plays the page wipe.
export function WipeLink({ to, color, textColor, label, onClick, ...props }) {
  const go = usePageWipe();

  const handleClick = (event) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    // Keyboard "clicks" report 0,0, so start those from the link itself.
    const rect = event.currentTarget.getBoundingClientRect();
    go(to, {
      color,
      textColor,
      label,
      x: event.clientX || rect.left + rect.width / 2,
      y: event.clientY || rect.top + rect.height / 2,
    });
  };

  return <Link to={to} onClick={handleClick} {...props} />;
}
