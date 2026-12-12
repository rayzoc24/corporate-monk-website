import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { navItems } from "./data/site";
import { Assessment } from "./pages/Assessment";
import { Framework } from "./pages/Framework";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Philosophy } from "./pages/Philosophy";
import { PlaceholderPage } from "./pages/PlaceholderPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function PageRoutes() {
  return (
    <Routes>
      {navItems.map((item) => (
        <Route
          element={
            item.href === "/" ? (
              <Home />
            ) : item.href === "/philosophy" ? (
              <Philosophy />
            ) : item.href === "/framework" ? (
              <Framework />
            ) : item.href === "/assessment" ? (
              <Assessment />
            ) : (
              <PlaceholderPage title={item.label} />
            )
          }
          key={item.href}
          path={item.href}
        />
      ))}
      <Route element={<NotFound />} path="*" />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a
        className="sr-only z-[60] rounded-md bg-ivory px-4 py-3 font-body text-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-2 focus:outline-offset-2 focus:outline-charcoal"
        href="#main-content"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <Navbar />
        <main className="flex-1" id="main-content" tabIndex={-1}>
          <PageRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
