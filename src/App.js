import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "./App.css";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import PageWrap from "./components/PageWrap";

import Home from "./pages/Home";
import Studio from "./pages/Studio";
import Work from "./pages/Work";
import Services from "./pages/Services";
import Formats from "./pages/Formats";
import Process from "./pages/Process";
import Contact from "./pages/Contact";

// ── Scroll to top on route change ──
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
};

// ── Animated routes ──
const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrap><Home /></PageWrap>} />
        <Route path="/studio" element={<PageWrap><Studio /></PageWrap>} />
        <Route path="/work" element={<PageWrap><Work /></PageWrap>} />
        <Route path="/services" element={<PageWrap><Services /></PageWrap>} />
        <Route path="/formats" element={<PageWrap><Formats /></PageWrap>} />
        <Route path="/process" element={<PageWrap><Process /></PageWrap>} />
        <Route path="/contact" element={<PageWrap><Contact /></PageWrap>} />
        {/* 404 */}
        <Route path="*" element={
          <PageWrap>
            <div className="min-h-screen flex flex-col items-center justify-center bg-charcoal grain px-6 text-center">
              <p className="font-serif italic text-gg-cyan text-xl mb-4">404</p>
              <h1 className="font-display font-extrabold uppercase text-white text-6xl md:text-9xl tracking-tighter leading-none mb-8">
                Perdu ?
              </h1>
              <a href="/" className="btn-pill btn-pill-cyan text-sm">
                Retour à l'accueil →
              </a>
            </div>
          </PageWrap>
        } />
      </Routes>
    </AnimatePresence>
  );
};

// ── App root ──
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        {/* Custom cursor — desktop only */}
        <Cursor />

        {/* Navigation */}
        <Nav />

        {/* Page content with transitions */}
        <ScrollToTop />
        <AnimatedRoutes />

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
