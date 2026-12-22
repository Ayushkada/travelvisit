import RichText from "../ui/RichText.jsx";

export const Note = ({ text, style }) => <RichText text={text} className={`note-box ${style || ""}`} />;

export const Banner = ({ text }) => <RichText text={text} className="review-banner" />;

export const Cta = ({ title, text }) => (
  <div className="cta">
    {title && <div className="cta-title">{title}</div>}
    <RichText text={text} className="cta-text" />
  </div>
);

export const Panel = ({ title, text }) => (
  <div className="panel-box">
    {title && <h3>{title}</h3>}
    <RichText text={text} />
  </div>
);

export const Fineprint = ({ text }) => <RichText text={text} className="fineprint" />;
