import RichText from "../ui/RichText.jsx";
import SmartLink from "../ui/SmartLink.jsx";

/**
 * The big title area at the top of a page.
 *   style "hero"   -> large gradient banner (used on the home page)
 *   style "banner" -> soft, light banner (used on hub pages)
 *   (no style)     -> compact gradient banner
 */
export default function HeaderBlock({ pill, title, tagline, text, buttons = [], style }) {
  const variant = style === "hero" ? "hero-large" : style === "banner" ? "hero-soft" : "hero-compact";
  return (
    <section className={`hero ${variant}`}>
      <div className="hero-inner">
        {pill && <span className="hero-pill">{pill}</span>}
        <h1>{title}</h1>
        {tagline && <p className="hero-tagline">{tagline}</p>}
        <RichText text={text} className="hero-text" />
        {buttons.length > 0 && (
          <div className="hero-buttons">
            {buttons.map((b, i) => (
              <SmartLink key={i} href={b.link} className={`btn ${i === 0 ? "btn-hero" : "btn-ghost"}`}>
                {b.text}
              </SmartLink>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
