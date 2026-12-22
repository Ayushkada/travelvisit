import SmartLink from "../ui/SmartLink.jsx";

/** Side-by-side lists of links (Railways / Rideshare / Car rentals). */
export default function Columns({ heading, items = [] }) {
  return (
    <div className="columns-block">
      {heading && <h3 className="columns-heading">{heading}</h3>}
      <div className="columns-grid">
        {items.map((col, i) => (
          <div key={i} className="columns-col" style={{ "--i": i }}>
            <h4>{col.title}</h4>
            {col.links.map((l, j) => (
              <SmartLink key={j} href={l.link} className="link-item">
                <span className="link-title">{l.text.replace(/\s*[→>]+\s*$/, "")}</span>
                {l.description && <span className="link-desc">{l.description}</span>}
              </SmartLink>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
