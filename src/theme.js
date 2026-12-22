// ============================================================
//  THEME  -  change the look of the WHOLE site from this file.
//  Edit the values between the quotes, save, and the site updates.
//  Colors are written like "#0284c7" (any color-picker website gives you these codes).
//
//  QUICK RE-THEME: change just  brand.primary  and  brand.secondary.
//  Everything else (buttons, cards, gradients, hover glows, badges) follows automatically,
//  in both light mode and dark mode.
// ============================================================

export const theme = {
  // ---- Brand colors -------------------------------------------------------
  brand: {
    primary: "#0284c7",   // main color: buttons, links, highlights
    secondary: "#6366f1", // second color: blends with the main one in gradients
    accent: "#fbbf24",    // small highlights (the tagline on the big banner)
  },

  // ---- Light mode ---------------------------------------------------------
  light: {
    background: "#f4f7fb", // page background
    surface: "#ffffff",    // cards, menus, boxes
    heading: "#0b1224",    // big titles
    text: "#3b4a63",       // normal text
    muted: "#64748b",      // smaller / lighter text
    border: "#e2e8f0",     // thin lines
  },

  // ---- Dark mode (the brand colors can be a bit brighter here) ------------
  dark: {
    primary: "#38bdf8",
    secondary: "#818cf8",
    background: "#080d19",
    surface: "#111a2e",
    heading: "#f1f5f9",
    text: "#c3cfe2",
    muted: "#8b9ab3",
    border: "#22304d",
  },

  // "system" = follow the visitor's device,  "light" = always light,  "dark" = always dark
  // (visitors can still switch with the sun/moon button in the header)
  defaultMode: "system",

  // ---- Fonts --------------------------------------------------------------
  // Pick any font from https://fonts.google.com, put its name below and paste the
  // "family=..." part of its Google link into googleFontsQuery.
  fonts: {
    heading: "'Plus Jakarta Sans', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    body: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    googleFontsQuery:
      "family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700",
  },

  // ---- Shape --------------------------------------------------------------
  shape: {
    radius: "18px",     // roundness of cards and boxes (0px = square corners)
    maxWidth: "1120px", // how wide the page content gets
  },
};
