import { useState } from "react";
import { NavLink } from "react-router-dom";
import { menu, isMega } from "../../lib/menu.js";
import { ChevronDown } from "../ui/Icons.jsx";

/* ---------- big multi-column menu (used when a menu item has 3+ levels) ---------- */
const hasGrandkids = (n) => n.children?.some((c) => c.children?.length);

function MegaColumn({ node }) {
  return (
    <div className="mega-col">
      <NavLink to={node.path} className="mega-col-title">{node.label}</NavLink>
      {node.children?.map((c) => (
        <NavLink key={c.path} to={c.path} className="mega-link">{c.label}</NavLink>
      ))}
    </div>
  );
}

function MegaGroup({ node, level = 1 }) {
  return (
    <section className={`mega-group level-${level}`}>
      <NavLink to={node.path} className="mega-head">{node.label}</NavLink>
      <div className="mega-grid">
        {/* simple columns first, nested groups (full-width rows) after them */}
        {node.children.filter((c) => !hasGrandkids(c)).map((c) => <MegaColumn key={c.path} node={c} />)}
        {node.children.filter(hasGrandkids).map((c) => <MegaGroup key={c.path} node={c} level={level + 1} />)}
      </div>
    </section>
  );
}

/* ---------- small drop-down (used when a menu item has one level of children) ---------- */
function Dropdown({ item }) {
  return (
    <div className="panel">
      <div className="panel-card dropdown">
        {item.children.map((c) => (
          <NavLink key={c.path} to={c.path} className="dropdown-link">{c.label}</NavLink>
        ))}
      </div>
    </div>
  );
}

export default function DesktopNav() {
  // after clicking a link the menu hides until the mouse leaves, so it never "sticks" open
  const [hidden, setHidden] = useState(false);
  const onPick = () => {
    setHidden(true);
    document.activeElement?.blur?.();
  };

  return (
    <nav
      className={`nav ${hidden ? "is-hidden" : ""}`}
      aria-label="Main"
      onMouseLeave={() => setHidden(false)}
      onClick={(e) => e.target.closest("a") && onPick()}
    >
      {menu.map((item) => {
        const kids = item.children?.length;
        const mega = isMega(item);
        return (
          <div key={item.path} className={`nav-item ${mega ? "has-mega" : ""}`}>
            <NavLink to={item.path} end={!kids} className="nav-link">
              {item.label}
              {kids ? <ChevronDown size={14} /> : null}
            </NavLink>

            {kids && mega && (
              <div className="panel mega">
                <div className="panel-card mega-card">
                  {item.children.map((c) =>
                    hasGrandkids(c) ? (
                      <MegaGroup key={c.path} node={c} />
                    ) : (
                      <section key={c.path} className="mega-group level-1">
                        <NavLink to={c.path} className="mega-head">{c.label}</NavLink>
                        <div className="mega-grid">
                          {c.children?.map((g) => (
                            <MegaColumn key={g.path} node={{ ...g, children: [] }} />
                          ))}
                        </div>
                      </section>
                    )
                  )}
                </div>
              </div>
            )}
            {kids && !mega && <Dropdown item={item} />}
          </div>
        );
      })}
    </nav>
  );
}
