import site from "../content/site.json";

export const menu = site.menu;

/** Does this item have children that themselves have children? -> shown as a big "mega" menu. */
export const isMega = (item) => !!item.children?.some((c) => c.children?.length);

/** Path of menu items from the top down to `path`, e.g. [Travel Guides, Around the World, Asia]. */
export function trailFor(path, items = menu, acc = []) {
  for (const item of items) {
    const next = [...acc, item];
    if (item.path === path) return next;
    if (item.children) {
      const found = trailFor(path, item.children, next);
      if (found.length) return found;
    }
  }
  return [];
}

/** True when `path` is this item or lives underneath it. */
export const isWithin = (item, path) =>
  item.path === "/" ? path === "/" : path === item.path || path.startsWith(item.path + "/");
