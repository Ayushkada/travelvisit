import { useCallback, useEffect, useState } from "react";
import { theme } from "../theme.js";

const KEY = "tv-color-mode";
const systemMode = () =>
  window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const initialMode = () => {
  const saved = localStorage.getItem(KEY);
  if (saved === "light" || saved === "dark") return saved;
  return theme.defaultMode === "system" ? systemMode() : theme.defaultMode;
};

function paint(mode) {
  document.documentElement.dataset.theme = mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#080d19" : "#f4f7fb");
}

/** Light / dark mode, remembered between visits. Applied before first paint (see main.jsx). */
export function initColorMode() {
  paint(initialMode());
}

export default function useColorMode() {
  const [mode, setMode] = useState(() => document.documentElement.dataset.theme || initialMode());

  // follow the device setting until the visitor picks one themselves
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const onChange = () => {
      if (!localStorage.getItem(KEY) && theme.defaultMode === "system") {
        const m = systemMode();
        paint(m);
        setMode(m);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next = mode === "dark" ? "light" : "dark";
    localStorage.setItem(KEY, next);
    paint(next);
    setMode(next);
  }, [mode]);

  return [mode, toggle];
}
