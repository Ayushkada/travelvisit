import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import site from "../../content/site.json";
import DesktopNav from "./DesktopNav.jsx";
import MobileNav from "./MobileNav.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { CloseIcon, MenuIcon, PlaneMark } from "../ui/Icons.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // close the phone menu whenever the page changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // shadow under the header once you scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll behind the open phone menu; Esc closes it
  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The phone menu sits next to (not inside) the header: the header's blur effect would
  // otherwise trap a full-screen "fixed" menu inside the 70px bar.
  return (
    <>
    <header className={`header ${scrolled || open ? "scrolled" : ""}`}>
      <div className="header-inner">
        <Link to="/" className="logo" aria-label={`${site.siteName} home`}>
          {site.logoImage ? (
            <img src={site.logoImage} alt={site.siteName} />
          ) : (
            <>
              <span className="logo-mark"><PlaneMark /></span>
              <span className="logo-text">{site.siteName}</span>
            </>
          )}
        </Link>

        <DesktopNav />

        <div className="header-actions">
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
    <MobileNav open={open} />
    </>
  );
}
