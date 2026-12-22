import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import PageView from "./components/PageView.jsx";
import { pages, notFoundPage } from "./lib/pages.js";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          {Object.entries(pages).map(([path, data]) => (
            <Route key={path} path={path} element={<PageView data={data} />} />
          ))}
          <Route path="*" element={<PageView data={notFoundPage} />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
