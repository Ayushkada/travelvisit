import { theme } from "../theme.js";

const toVars = (obj) =>
  Object.entries(obj)
    .map(([k, v]) => `--${k}:${v};`)
    .join("");

/** Turns src/theme.js into CSS variables (light + dark) and loads the fonts. */
export function applyTheme() {
  const { brand, light, dark, fonts, shape } = theme;

  const css = `
:root{${toVars({ ...brand, ...light })}
--font-heading:${fonts.heading};--font-body:${fonts.body};
--radius:${shape.radius};--max-width:${shape.maxWidth};color-scheme:light}
[data-theme="dark"]{${toVars(dark)}color-scheme:dark}`;

  let style = document.getElementById("theme-vars");
  if (!style) {
    style = document.createElement("style");
    style.id = "theme-vars";
    document.head.prepend(style);
  }
  style.textContent = css;

  if (fonts.googleFontsQuery && !document.getElementById("theme-fonts")) {
    const link = document.createElement("link");
    link.id = "theme-fonts";
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${fonts.googleFontsQuery}&display=swap`;
    document.head.appendChild(link);
  }
}
