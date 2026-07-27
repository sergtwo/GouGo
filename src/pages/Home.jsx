import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeUp, LineReveal, ScaleIn } from "../components/Reveal";
import Marquee from "../components/Marquee";
import Counter from "../components/Counter";
import Magnetic from "../components/Magnetic";
import { CLIENTS, SERVICES, WORK_ITEMS, STATS, IMAGES } from "../lib/data";

// Animated hero line
const HeroLine = ({ children, delay = 0 }) => (
  <div className="overflow-hidden">
    <motion.div
      initial={{ y: "108%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  </div>
);

const Home = () => {
  const showreelRef = useRef(null);
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 90]);

  return (
    <div className="bg-[#ffcc00] grain">

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 pt-28 pb-10 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-60"
          style={{ background: "radial-gradient(circle, rgba(0,217,232,0.12) 0%, transparent 70%)" }} />
        <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none opacity-40"
          style={{ background: "radial-gradient(circle, rgba(217,0,200,0.10) 0%, transparent 70%)" }} />

        {/* Top strip */}
        <motion.div className="flex justify-between items-center relative z-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}>
          <span className="text-navy font-bold text-xs tracking-[0.35em] uppercase font-display">Paris — Studio d'animation</span>
          <span className="text-navy font-bold text-xs tracking-[0.35em] uppercase font-display">Est. 2017</span>
        </motion.div>

        {/* Main display */}
        <div className="flex flex-col mt-8 relative z-10">
          <div className="overflow-hidden mb-2">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-navy font-display font-extrabold uppercase tracking-wider"
              style={{ fontSize: "clamp(20px, 2.5vw, 36px)" }}
            >
              Donner vie aux histoires.
            </motion.p>
          </div>

          {/* GOU and GO displayed side-by-side as a single word GOUGO */}
          <div className="flex flex-row items-baseline">
            <HeroLine delay={0.45}>
              <h1
                className="font-display font-black text-navy leading-[0.85] tracking-tighter"
                style={{ fontSize: "clamp(68px, 16vw, 240px)" }}
              >
                GOU
              </h1>
            </HeroLine>
            <HeroLine delay={0.56}>
              <h1
                className="font-display font-black leading-[0.85] tracking-tighter"
                style={{
                  fontSize: "clamp(68px, 16vw, 240px)",
                  color: "transparent",
                  WebkitTextStroke: "2px #17164D",
                }}
              >
                GO
              </h1>
            </HeroLine>
          </div>

          {/* Animated underline */}
          <motion.div
            initial={{ scaleX: 0, transformOrigin: "left" }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-[4px] bg-navy mt-4 rounded-full max-w-sm"
          />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mt-10 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-navy font-bold text-lg md:text-xl leading-relaxed max-w-2xl font-body"
          >
            Studio de création d'animation & production de récits visuels.<br />
            Du développement éditorial à la réalisation finale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex items-center gap-6"
          >
            <Magnetic>
              <Link to="/work" className="btn-pill btn-pill-gradient" data-testid="hero-cta-work">
                Voir notre work →
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/contact" className="btn-pill btn-pill-navy" data-testid="hero-cta-contact">
                Nous contacter
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[2px] h-12 bg-navy rounded-full"
          />
        </motion.div>
      </section>

      {/* ── CLIENTS MARQUEE ───────────────────────────── */}
      <div className="py-6 border-y border-navy/15 overflow-hidden bg-off-white/40">
        <Marquee speed={38}>
          {CLIENTS.map((c) => (
            <span key={c} className="font-display font-extrabold uppercase text-navy/40 text-sm tracking-[0.4em] px-12">
              {c}
            </span>
          ))}
        </Marquee>
      </div>

      {/* ── SHOWREEL ──────────────────────────────────── */}
      <section ref={showreelRef} className="relative overflow-hidden mx-6 md:mx-12 my-12 rounded-2xl shadow-navy-soft" style={{ height: "80vh" }}>
        <motion.div className="absolute inset-0" style={{ y: imgY }}>
          <img
            src={IMAGES.showreelPoster}
            alt="GouGo Studio showreel"
            className="w-full h-[115%] object-cover object-center -top-[7.5%] absolute"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/10 to-transparent" />
        </motion.div>

        <div data-cursor="view" className="absolute inset-0 flex items-end p-8 md:p-12">
          <FadeUp>
            <Magnetic>
              <Link to="/work" className="btn-pill btn-pill-gradient" data-testid="showreel-work-cta">
                <span>Voir notre travail</span>
                <span>→</span>
              </Link>
            </Magnetic>
          </FadeUp>
        </div>

        <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
          <span className="text-white text-xs font-display font-semibold tracking-widest uppercase">Showreel 2025</span>
        </div>
      </section>

      {/* ── MISSION ───────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
          <div className="md:col-span-2">
            <FadeUp>
              <span className="font-display font-bold uppercase text-navy/40 text-xs tracking-[0.45em]">Mission</span>
            </FadeUp>
          </div>
          <div className="md:col-span-10">
            <LineReveal>
              <p className="font-display font-black text-navy uppercase leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(32px, 5.5vw, 76px)" }}>
                Créer des contenus animés
              </p>
            </LineReveal>
            <LineReveal delay={0.1}>
              <p className="font-display font-black uppercase leading-[1.05] tracking-tight text-navy/60"
                style={{ fontSize: "clamp(32px, 5.5vw, 76px)" }}>
                qui marquent les esprits.
              </p>
            </LineReveal>
            <FadeUp delay={0.25} className="mt-8">
              <p className="text-navy font-semibold text-lg md:text-xl leading-relaxed max-w-3xl font-body">
                Du récit documentaire à la publicité digitale — nous transformons chaque idée 
                en expérience visuelle forte, cohérente et adaptée à son public. 
                La technologie accompagne la création, mais l'histoire reste au cœur du projet.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ──────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36 bg-off-white/40 border-y border-navy/10">
        <div className="flex justify-between items-end mb-16">
          <FadeUp>
            <p className="gradient-text font-display font-extrabold text-2xl uppercase tracking-widest">Ce que nous faisons</p>
          </FadeUp>
          <FadeUp>
            <Link to="/services" className="font-body text-navy font-bold text-sm tracking-widest uppercase link-line hover:text-navy/70">
              Tout voir →
            </Link>
          </FadeUp>
        </div>

        <div className="divide-y divide-navy/15">
          {SERVICES.map((s, i) => (
            <FadeUp key={s.slug} delay={i * 0.07}>
              <Link
                to="/services"
                className="group flex items-center justify-between py-8 md:py-10 hover:bg-[#ffcc00] hover:-mx-4 hover:px-4 rounded-xl transition-all duration-500 cursor-none"
                data-testid={`home-service-${s.slug}`}
              >
                <div className="flex items-baseline gap-5 md:gap-10">
                  <span className="text-navy/50 text-lg font-body font-bold shrink-0">{s.num}</span>
                  <span className="font-display font-extrabold text-navy text-3xl md:text-5xl tracking-tight group-hover:gradient-text transition-all duration-300 leading-tight">
                    {s.title}
                  </span>
                </div>
                <div className="flex items-center gap-8 shrink-0">
                  <span className="text-navy font-semibold text-base hidden md:block text-right max-w-[240px] font-body leading-snug">{s.short}</span>
                  <span className="text-navy text-2xl group-hover:translate-x-2 transition-all duration-300">→</span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── FEATURED WORK ─────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36">
        <div className="flex justify-between items-end mb-16">
          <FadeUp>
            <h2 className="font-display font-black text-navy uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(48px, 9vw, 130px)" }}>
              Work
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Magnetic>
              <Link to="/work" className="font-body text-navy font-bold text-sm uppercase tracking-widest link-line hover:text-navy/70" data-testid="home-work-all">
                Tous les projets →
              </Link>
            </Magnetic>
          </FadeUp>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-8">
          <FadeUp className="col-span-12 md:col-span-8">
            <WorkCard item={WORK_ITEMS[0]} aspect="aspect-[4/3]" />
          </FadeUp>
          <FadeUp className="col-span-12 md:col-span-4" delay={0.1}>
            <WorkCard item={WORK_ITEMS[1]} aspect="aspect-square" />
          </FadeUp>
          <FadeUp className="col-span-12" delay={0.15}>
            <WorkCard item={WORK_ITEMS[2]} aspect="aspect-[21/8]" />
          </FadeUp>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────── */}
      <section className="bg-navy px-6 md:px-12 py-24 relative overflow-hidden rounded-2xl mx-6 md:mx-12 my-12 shadow-navy-soft">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #00D9E8 0%, transparent 70%)" }} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08}>
              <div className="font-display font-black text-white leading-none" style={{ fontSize: "clamp(40px, 7vw, 100px)" }}>
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="gradient-text font-display font-extrabold text-sm uppercase tracking-widest mt-3">{s.label}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── MANIFESTO ─────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-40 bg-off-white/40 border-y border-navy/10">
        <LineReveal>
          <blockquote className="font-display font-black text-navy uppercase leading-[1.08] tracking-tight"
            style={{ fontSize: "clamp(24px, 4.5vw, 66px)" }}>
            "La technologie accompagne la création,
          </blockquote>
        </LineReveal>
        <LineReveal delay={0.1}>
          <blockquote className="font-display font-black uppercase leading-[1.08] tracking-tight text-navy/60"
            style={{ fontSize: "clamp(24px, 4.5vw, 66px)" }}>
            mais l'histoire reste au cœur du projet."
          </blockquote>
        </LineReveal>
        <FadeUp delay={0.3} className="mt-12 flex">
          <Magnetic>
            <Link to="/studio" className="btn-pill btn-pill-navy" data-testid="home-studio-link">
              Notre studio →
            </Link>
          </Magnetic>
        </FadeUp>
      </section>

      {/* ── CTA FINAL ─────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,217,232,0.06) 0%, transparent 100%)" }} />
        <FadeUp>
          <p className="gradient-text font-display font-extrabold text-lg uppercase tracking-widest mb-4">Prêt à créer ensemble ?</p>
          <h2 className="font-display font-black text-navy leading-none tracking-tight mb-10"
            style={{ fontSize: "clamp(32px, 6vw, 88px)" }}>
            Parlons de votre projet
          </h2>
          <Magnetic>
            <Link to="/contact" className="btn-pill btn-pill-gradient text-base px-10 py-4" data-testid="home-final-cta">
              Démarrer un projet →
            </Link>
          </Magnetic>
        </FadeUp>
      </section>
    </div>
  );
};

// ── Reusable Work Card ──────────────────────────────
const WorkCard = ({ item, aspect }) => (
  <Link
    to="/work"
    className="group block relative overflow-hidden rounded-xl bg-off-white card-hover cursor-none"
    data-cursor="view"
    data-testid={`work-card-${item.id}`}
  >
    <div className={`${aspect} overflow-hidden`}>
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
    </div>

    {/* Accent top bar */}
    <div className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 gradient-bg rounded-tl-xl" />

    <div className="absolute bottom-0 left-0 p-5 md:p-6">
      <p className="text-white/50 text-[10px] uppercase tracking-[0.28em] mb-1 font-body">{item.client} — {item.type}</p>
      <h3 className="font-display font-bold text-white tracking-tight leading-tight group-hover:gradient-text transition-all duration-300"
        style={{ fontSize: "clamp(18px, 2.2vw, 30px)" }}>
        {item.title}
      </h3>
    </div>
    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
      <span className="text-white/70 text-[10px] font-mono tracking-wider">{item.year}</span>
    </div>
  </Link>
);

export default Home;
