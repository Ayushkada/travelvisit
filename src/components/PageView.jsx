import { useEffect } from "react";
import site from "../content/site.json";
import { blocks } from "./blocks/index.js";
import Breadcrumbs from "./layout/Breadcrumbs.jsx";

/** Draws one page from its content file: breadcrumbs, then each block in order. */
export default function PageView({ data }) {
  useEffect(() => {
    if (data?.title) document.title = `${data.title} | ${site.siteName}`;
  }, [data]);

  if (!data) return null;
  return (
    <div className="wrap">
      <Breadcrumbs />
      {data.sections.map((s, i) => {
        const Block = blocks[s.type];
        if (!Block) return null;
        return (
          <div key={i} id={s.anchor} className={`block block-${s.type}`} style={{ "--b": i }}>
            <Block {...s} />
          </div>
        );
      })}
    </div>
  );
}
