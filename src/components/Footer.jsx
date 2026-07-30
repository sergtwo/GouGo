import { Link } from "react-router-dom";
import Counter from "./Counter";
import { FadeUp } from "./Reveal";
import Magnetic from "./Magnetic";
import { STATS } from "../lib/data";

const Footer = () => (
  <footer className="bg-navy relative z-10 overflow-hidden" data-testid="footer">
    {/* Decorative gradient line */}
    <div className="divider-gradient" />



    {/* ── Stats ── */}
    <div className="px-6 md:px-12 pt-20 pb-16 grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-white/10 relative">
      {STATS.map((s, i) => (
        <FadeUp key={s.label} delay={i * 0.08}>
          <div
            className="font-display font-bold text-white leading-none"
            style={{ fontSize: "clamp(44px, 8vw, 100px)" }}
            data-testid={`footer-stat-${s.label.split(" ")[0].toLowerCase()}`}
          >
            <Counter value={s.value} suffix={s.suffix} />
          </div>
          <p className="text-white/50 mt-3 text-sm font-body">{s.label}</p>
        </FadeUp>
      ))}
    </div>

    {/* ── CTA Block ── */}
    <div className="px-6 md:px-12 py-20 flex flex-col md:flex-row md:items-end justify-between gap-12 relative">
      <FadeUp>
        <p className="text-cyan font-display font-semibold text-lg mb-4 tracking-widest uppercase">Un projet en tête ?</p>
        <Magnetic>
          <Link
            to="/contact"
            data-testid="footer-cta-contact"
            className="font-display font-extrabold text-white leading-none inline-block group relative"
            style={{ fontSize: "clamp(28px, 5.5vw, 76px)", letterSpacing: "-0.02em" }}
          >
            <span className="relative z-10 group-hover:text-cyan transition-colors duration-300">
              Donner vie à votre histoire <span className="inline-block group-hover:translate-x-3 transition-transform duration-300">→</span>
            </span>
            <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-cyan group-hover:w-full transition-all duration-500 rounded-full" />
          </Link>
        </Magnetic>
      </FadeUp>

      {/* Links */}
      <div className="flex gap-14 text-sm text-white/50 font-body">
        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.35em] text-white/25 font-display">Pages</span>
          {[
            { to: "/studio", label: "Studio" },
            { to: "/work", label: "Work" },
            { to: "/services", label: "Services" },
            { to: "/formats", label: "Formats" },
            { to: "/process", label: "Process" },
            { to: "/faq", label: "FAQ" },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="link-line hover:text-white transition-colors duration-300 w-fit text-white/50">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.35em] text-white/25 font-display">Contact</span>
          <a href="mailto:hello@gougo.studio" className="link-line hover:text-white transition-colors w-fit text-white/50" data-testid="footer-email">
            hello@gougo.studio
          </a>
          <span className="text-white/50">Paris, France</span>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="link-line hover:text-white transition-colors w-fit text-white/50">Instagram</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="link-line hover:text-white transition-colors w-fit text-white/50">LinkedIn</a>
        </div>
      </div>
    </div>

    {/* ── Watermark ── */}
    <div className="overflow-hidden select-none pointer-events-none" aria-hidden="true">
      <p className="font-display font-bold text-white/[0.04] leading-none tracking-tighter"
        style={{ fontSize: "clamp(80px, 22vw, 300px)", marginBottom: "clamp(-30px, -5vw, -60px)" }}>
        GOUGO
      </p>
    </div>

    {/* ── Copyright ── */}
    <div className="px-6 md:px-12 py-5 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 text-xs text-white/25 font-body">
      <span>© {new Date().getFullYear()} GouGo Studio — Donner vie aux histoires.</span>
      <span className="font-body italic">Studio d'animation & récits visuels · Paris</span>
    </div>
  </footer>
);

export default Footer;
