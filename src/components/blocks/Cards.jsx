import RichText from "../ui/RichText.jsx";
import SmartLink from "../ui/SmartLink.jsx";
import { ChevronRight } from "../ui/Icons.jsx";

export default function Cards({ items = [], columns, style }) {
  return (
    <div className={`cards ${style || ""}`} style={columns ? { "--cols": columns } : undefined}>
      {items.map((c, i) => {
        const body = (
          <>
            {c.icon && <span className="card-icon" aria-hidden="true">{c.icon}</span>}
            {c.badge && <span className="badge">{c.badge}</span>}
            {c.title && <h3>{c.title}</h3>}
            <RichText text={c.text} className="card-text" />
            {c.note && <RichText text={c.note} className="mini-note" />}
            {c.linkText && (
              <span className="card-link">
                {c.linkText.replace(/\s*[→>]+\s*$/, "")} <ChevronRight size={16} />
              </span>
            )}
          </>
        );
        const style = { "--i": i };
        return c.link ? (
          <SmartLink key={i} style={style} href={c.link} className="card is-link">{body}</SmartLink>
        ) : (
          <div key={i} style={style} className="card">{body}</div>
        );
      })}
    </div>
  );
}
