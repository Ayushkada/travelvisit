import { Link, useLocation } from "react-router-dom";
import { trailFor } from "../../lib/menu.js";
import { ChevronRight } from "../ui/Icons.jsx";

/** "Home › Travel Guides › Around the World › Asia" - built from the menu automatically. */
export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const trail = trailFor(pathname.toLowerCase());
  if (trail.length < 2) return null;

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {trail.map((t, i) => (
        <span key={t.path} className="crumb">
          <ChevronRight />
          {i === trail.length - 1 ? (
            <span aria-current="page">{t.label}</span>
          ) : (
            <Link to={t.path}>{t.label}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
