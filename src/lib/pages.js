// Every file in src/content/pages/ (including sub-folders) becomes a page automatically.
//   home.json                         -> "/"
//   faq.json                          -> "/faq"
//   travel-guides/trip-ideas.json     -> "/travel-guides/trip-ideas"
const files = import.meta.glob("../content/pages/**/*.json", { eager: true });

export const pages = Object.fromEntries(
  Object.entries(files).map(([file, mod]) => {
    const slug = file.replace("../content/pages/", "").replace(/\.json$/, "").toLowerCase();
    return [slug === "home" ? "/" : `/${slug}`, mod.default];
  })
);

export const notFoundPage = {
  title: "Page not found",
  sections: [
    {
      type: "header",
      pill: "404",
      title: "Page not found",
      text: "Sorry, that page doesn't exist (yet).\n\n[[Back to home|/]]",
    },
  ],
};
