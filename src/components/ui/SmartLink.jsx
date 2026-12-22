import { Link } from "react-router-dom";

/** In-page jump like "#best-regions" (works with the hash-based router). */
export function jumpTo(href) {
  const el = document.getElementById(href.slice(1));
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * One link component for everything:
 *   "/faq"        -> page inside the site
 *   "#section"    -> scroll to a block on the same page
 *   "https://..." -> opens in a new tab
 *   "tel:..." / "mailto:..." -> normal links
 */
export default function SmartLink({ href, className, children, ...rest }) {
  if (!href) return <span className={className}>{children}</span>;

  if (href.startsWith("#"))
    return (
      <a href={href} className={className} onClick={(e) => { e.preventDefault(); jumpTo(href); }} {...rest}>
        {children}
      </a>
    );

  if (href.startsWith("/"))
    return <Link to={href} className={className} {...rest}>{children}</Link>;

  const external = /^https?:/.test(href);
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
