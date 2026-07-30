import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./Magnetic";

const LINKS = [
  { to: "/studio",   label: "Studio" },
  { to: "/work",     label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/formats",  label: "Formats" },
  { to: "/process",  label: "Process" },
  { to: "/faq",      label: "FAQ" },
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [lang, setLang] = useState("FR");

  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[70]" data-testid="nav-header">
        <motion.div
          animate={{
            backgroundColor: scrolled ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0)",
            backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
            borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid transparent",
          }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center justify-between px-6 md:px-12 h-[72px]">
            {/* Logo */}
            <Link
              to="/"
              data-testid="nav-logo"
              className="flex items-center gap-2.5"
              onClick={() => window.__lenis?.scrollTo(0, { immediate: true })}
            >
              <img
                src="/images/logo.png"
                alt="GouGo Studio"
                className="h-9 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  data-testid={`nav-link-${l.label.toLowerCase()}`}
                  className={({ isActive }) =>
                    `link-line text-[12px] tracking-wide font-display font-medium transition-colors duration-300 ${
                      isActive ? "active font-bold" : ""
                    } ${
                      location.pathname === "/" && !scrolled
                        ? (isActive ? "text-white font-bold" : "text-white/70 hover:text-white")
                        : (isActive ? "text-navy font-bold" : "text-navy/70 hover:text-navy")
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="flex bg-navy/5 p-0.5 rounded-full border border-navy/10">
                <button
                  onClick={() => setLang("FR")}
                  className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-display font-bold transition-all duration-300 ${
                    lang === "FR" ? "bg-navy text-white shadow-sm" : "text-navy/60 hover:text-navy"
                  }`}
                >
                  FR
                </button>
                <button
                  onClick={() => setLang("ENG")}
                  className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-display font-bold transition-all duration-300 ${
                    lang === "ENG" ? "bg-navy text-white shadow-sm" : "text-navy/60 hover:text-navy"
                  }`}
                >
                  ENG
                </button>
              </div>
              <Magnetic>
                <Link
                  to="/contact"
                  data-testid="nav-cta-contact"
                  className="btn-pill btn-pill-gradient text-[11px]"
                >
                  Démarrer un projet
                </Link>
              </Magnetic>
            </nav>

            {/* Mobile toggle */}
            <button
              data-testid="nav-mobile-toggle"
              onClick={() => setOpen(!open)}
              className="md:hidden flex flex-col gap-[5px] p-2 relative z-[80]"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} className="block w-5 h-[1.5px] bg-navy origin-center" transition={{ duration: 0.3 }} />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className="block w-5 h-[1.5px] bg-navy" transition={{ duration: 0.3 }} />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} className="block w-5 h-[1.5px] bg-navy origin-center" transition={{ duration: 0.3 }} />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="nav-mobile-menu"
            className="md:hidden fixed inset-0 z-[65] bg-[#ffcc00] flex flex-col justify-between px-8 pt-28 pb-12 overflow-hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Gradient top bar */}
            <div className="absolute top-0 left-0 w-full h-1 gradient-bg" />



            <nav className="flex flex-col gap-1 relative">
              {[...LINKS, { to: "/contact", label: "Contact" }].map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between py-4 border-b border-light-gray"
                    data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                  >
                    <span className="font-display font-bold text-navy text-3xl tracking-tight group-hover:opacity-60 transition-opacity duration-300">
                      {l.label}
                    </span>
                    <span className="text-muted group-hover:text-navy text-xl transition-colors">→</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              <p className="text-muted text-xs tracking-widest uppercase mb-2 font-display">Contact</p>
              <a href="mailto:hello@gougo.studio" className="text-navy text-sm hover:text-cyan transition-colors font-body">
                hello@gougo.studio
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
