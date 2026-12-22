import useColorMode from "../../lib/useColorMode.js";
import { MoonIcon, SunIcon } from "../ui/Icons.jsx";

export default function ThemeToggle() {
  const [mode, toggle] = useColorMode();
  const dark = mode === "dark";
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
