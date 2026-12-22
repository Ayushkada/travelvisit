import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { menu, isWithin } from "../../lib/menu.js";
import { ChevronDown, PhoneIcon } from "../ui/Icons.jsx";
import site from "../../content/site.json";

/** One row of the phone menu. Rows with children expand like an accordion. */
function Row({ item, depth }) {
  const { pathname } = useLocation();
  const kids = item.children?.length;
  const [open, setOpen] = useState(() => !!kids && isWithin(item, pathname));

  return (
    <div className={`m-item depth-${depth}`}>
      <div className="m-row">
        <NavLink to={item.path} end={!kids} className="m-link">{item.label}</NavLink>
        {kids ? (
          <button
            type="button"
            className={`m-toggle ${open ? "open" : ""}`}
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${item.label}`}
            onClick={() => setOpen(!open)}
          >
            <ChevronDown />
          </button>
        ) : null}
      </div>
      {kids && open && (
        <div className="m-sub">
          {item.children.map((c) => <Row key={c.path} item={c} depth={depth + 1} />)}
        </div>
      )}
    </div>
  );
}

export default function MobileNav({ open }) {
  return (
    <div id="mobile-nav" className={`mobile-nav ${open ? "open" : ""}`} aria-hidden={!open}>
      <nav aria-label="Mobile">
        {menu.map((item) => <Row key={item.path} item={item} depth={0} />)}
      </nav>
      {site.phone && (
        <a className="btn btn-primary m-call" href={`tel:${site.phone.replace(/\D/g, "")}`}>
          <PhoneIcon /> Call {site.phone}
        </a>
      )}
    </div>
  );
}
