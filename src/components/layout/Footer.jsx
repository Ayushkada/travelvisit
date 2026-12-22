import { Link } from "react-router-dom";
import site from "../../content/site.json";
import SmartLink from "../ui/SmartLink.jsx";
import { ArrowUp, PhoneIcon } from "../ui/Icons.jsx";

export default function Footer() {
  const { footer, phone } = site;
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">{site.siteName}</Link>
            <p>{site.tagline}</p>
            {phone && (
              <a className="btn btn-light" href={`tel:${phone.replace(/\D/g, "")}`}>
                <PhoneIcon /> {phone}
              </a>
            )}
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((l) => (
                <SmartLink key={l.path} href={l.path}>{l.label}</SmartLink>
              ))}
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <span>{footer.text}</span>
          <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
