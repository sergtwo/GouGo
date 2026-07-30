import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeUp } from "../components/Reveal";
import Marquee from "../components/Marquee";
import Counter from "../components/Counter";
import Magnetic from "../components/Magnetic";
import { SERVICES, WORK_ITEMS, STATS } from "../lib/data";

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
  const ctaRef = useRef(null);
  const zoomTargetRef = useRef(null);

  const { scrollYProgress: zoomProgress } = useScroll({
    target: zoomTargetRef,
    offset: ["start center", "end center"]
  });

  // Smooth width expansion from compact card (25% width) to 100% full screen width
  const containerWidth = useTransform(zoomProgress, [0, 0.25, 0.75, 1], ["25%", "35%", "100%", "100%"]);

  return (
    <div className="bg-white grain">

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 pt-28 pb-10 overflow-hidden">
        
        {/* Background video overlay */}
        <div className="absolute inset-0 z-0">
          <video
            src="/teaser.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/25 mix-blend-multiply" />
        </div>

        {/* Top strip */}
        <motion.div className="flex justify-between items-center relative z-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}>
          <span className="text-white font-bold text-xs tracking-[0.35em] uppercase font-display">Paris — Studio d'animation</span>
          <span className="text-white font-bold text-xs tracking-[0.35em] uppercase font-display">Est. 2017</span>
        </motion.div>

        {/* Main display */}
        <div className="flex flex-col mt-8 relative z-10">
          <div className="overflow-hidden mb-2">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-white font-display font-extrabold uppercase tracking-wider"
              style={{ fontSize: "clamp(20px, 2.5vw, 36px)" }}
            >
              Donner vie aux histoires.
            </motion.p>
          </div>

          {/* GOU and GO displayed side-by-side as a single word GOUGO */}
          <div className="flex flex-row items-baseline">
            <HeroLine delay={0.45}>
              <h1
                className="font-display font-black text-white leading-[0.85] tracking-tighter"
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
                  WebkitTextStroke: "2px #FFFFFF",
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
            className="h-[4px] bg-white mt-4 rounded-full max-w-sm"
          />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mt-10 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-white font-bold text-lg md:text-xl leading-relaxed max-w-2xl font-body"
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
            className="w-[2px] h-12 bg-white rounded-full"
          />
        </motion.div>
      </section>

      {/* ── HOOK SECTION (WE ANIMATE YOUR STORIES *) ── */}
      <div ref={zoomTargetRef} className="relative bg-cover bg-center bg-no-repeat w-full" style={{ backgroundImage: "url('/bgd_hook.png?v=2')" }}>
        <section ref={showreelRef} className="px-6 md:px-12 pt-72 pb-36 md:pt-96 md:pb-52 text-navy flex flex-col items-center justify-center relative overflow-hidden z-20">
          <div className="max-w-7xl w-full text-center relative flex flex-col items-center">
            {/* Main Typographic Hook */}
            <div className="relative select-none flex flex-col items-center w-full">
              
              <h2 className="font-display font-extrabold uppercase leading-[0.85] tracking-tighter text-navy flex flex-col items-center w-full"
                  style={{ fontSize: "clamp(64px, 16vw, 240px)" }}>
                <FadeUp>
                  <span>WE ANIMATE</span>
                </FadeUp>
                
                {/* Second line: *(image) */}
                <FadeUp delay={0.1} className="flex flex-row items-center justify-center gap-[0.05em] h-[1em] mt-[0.05em] shrink-0 relative">
                  
                  {/* Custom SVG Asterisk from folder (half height of parenthesis [0.5em], aligned to the top) */}
                  <div className="h-[1em] flex items-start shrink-0">
                    <img
                      src="/images/asterisk.svg"
                      alt="Asterisk"
                      className="h-[0.5em] w-auto object-contain pointer-events-none select-none mt-[0.05em]"
                      style={{ filter: "invert(12%) sepia(34%) saturate(3025%) hue-rotate(224deg) brightness(96%) contrast(92%)" }}
                      draggable="false"
                    />
                  </div>
                  
                  {/* Parenthesis Wrapper (1em height to match font line height exactly) */}
                  <div className="flex items-center justify-center shrink-0 h-[1em] relative">
                    {/* Left Parenthesis from folder */}
                    <img
                      src="/images/parenthese.svg"
                      alt="Parenthesis Left"
                      className="h-[1em] w-auto object-contain pointer-events-none select-none"
                      style={{ filter: "invert(12%) sepia(34%) saturate(3025%) hue-rotate(224deg) brightness(96%) contrast(92%)" }}
                      draggable="false"
                    />
                    
                    {/* Inline Image without zoom animation */}
                    <div
                      className="overflow-hidden bg-navy/5 border border-navy/10 shrink-0 mx-[0.06em] rounded-none"
                      style={{ width: "0.72em", height: "1em" }}
                    >
                      <img
                        src="https://images.unsplash.com/photo-1598201116904-9613ee826e9a?crop=entropy&cs=srgb&fm=jpg&q=85&w=400"
                        alt="Creative Portrait"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Right Parenthesis from folder */}
                    <img
                      src="/images/parenthese.svg"
                      alt="Parenthesis Right"
                      className="h-[1em] w-auto object-contain pointer-events-none select-none"
                      style={{ transform: "scaleX(-1)", filter: "invert(12%) sepia(34%) saturate(3025%) hue-rotate(224deg) brightness(96%) contrast(92%)" }}
                      draggable="false"
                    />
                  </div>
                </FadeUp>

                <FadeUp delay={0.2}>
                  <span className="text-navy">YOUR</span>
                </FadeUp>
                <FadeUp delay={0.3}>
                  <span className="text-navy">STORIES</span>
                </FadeUp>
              </h2>

              {/* CTA Bouton Contour Bleu Navy (Couleur de la charte) placé sous STORIES */}
              <FadeUp delay={0.4} className="mt-12 mb-16 z-30">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-10 py-5 border-4 border-navy bg-navy text-white font-display font-extrabold uppercase text-sm md:text-base tracking-wider rounded-full hover:bg-transparent hover:text-navy transition-all duration-300"
                >
                  START YOUR PROJECT NOW
                </Link>
              </FadeUp>

            </div>
          </div>
        </section>

        {/* Video en dessous du bloc qui s'agrandit en largeur jusqu'à 100% écran */}
        <section className="w-full py-12 flex flex-col justify-center items-center overflow-hidden">
          <motion.div
            className="overflow-hidden rounded-none origin-center"
            style={{
              width: containerWidth,
              willChange: "width"
            }}
          >
            <video
              src="/Zalat_Bgd.webm"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto block"
            />
          </motion.div>
        </section>
      </div>

      {/* ── CLIENTS MARQUEE (Bande de confiance) ───────── */}
      <div className="mt-12 mb-12 py-12 overflow-hidden bg-white select-none pointer-events-none">
        <p className="text-center text-navy font-display font-extrabold uppercase text-base md:text-xl tracking-[0.45em] mb-10 select-none">Ils nous font confiance</p>
        <Marquee speed={65}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((num) => (
            <div key={num} className="inline-flex items-center justify-center px-16 select-none">
              <img
                src={`/images/logos/${num}.png`}
                alt={`Partner ${num}`}
                className="h-28 md:h-36 w-auto object-contain select-none pointer-events-none"
                draggable="false"
              />
            </div>
          ))}
        </Marquee>
      </div>

      {/* ── POSITIONNEMENT / MANIFESTO ────────────────── */}
      <section className="w-full px-6 md:px-12 py-20 md:py-28 bg-[#17164D] text-white mt-12 mb-0 rounded-none relative overflow-hidden" style={{ backgroundImage: "url('/bgd_Manifesto.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundBlendMode: "darken" }}>
        <div className="relative z-10 px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 max-w-[1400px] mx-auto items-start">
          
          {/* Gauche: Bloc GOUGO + STUDIO empilé */}
          <div className="md:col-span-5 flex flex-col items-start select-none">
            <FadeUp>
              <div className="flex flex-col">
                <div className="flex flex-row items-baseline font-display font-black leading-[0.85] tracking-tighter">
                  <span className="text-white text-6xl md:text-8xl lg:text-[108px]">GOU</span>
                  <span className="text-6xl md:text-8xl lg:text-[108px]" style={{ color: "transparent", WebkitTextStroke: "2.5px #FFFFFF" }}>GO</span>
                </div>
                <div className="text-white font-display font-light uppercase text-xl md:text-3xl lg:text-4xl tracking-[0.62em] mt-2 pl-1">
                  STUDIO
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Droite: Titre 2 lignes + Paragraphes + CTA */}
          <div className="md:col-span-7 flex flex-col items-start pt-1">
            <FadeUp>
              <h2 className="font-display font-extrabold text-white leading-[1.1] tracking-tight text-3xl md:text-4xl lg:text-5xl">
                Animation is not a format.<br />
                It is a language.
              </h2>
            </FadeUp>
            <FadeUp delay={0.1} className="mt-6">
              <p className="text-white/90 font-normal text-base md:text-lg leading-relaxed font-body max-w-2xl">
                Movement, rhythm, and imagery allow brands to express what words alone cannot convey.
              </p>
            </FadeUp>
            <FadeUp delay={0.2} className="mt-4">
              <p className="text-white/90 font-normal text-base md:text-lg leading-relaxed font-body max-w-2xl">
                At GouGO, we create animated films, visual narratives, and storytelling experiences for brands, agencies, and production studios.
              </p>
            </FadeUp>
            <FadeUp delay={0.3} className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-7 py-3 bg-white text-[#17164D] border-2 border-white font-display font-bold uppercase text-xs tracking-wider rounded-full hover:bg-[#17164D] hover:text-white hover:border-white transition-all duration-300 shadow-md group"
              >
                <span>CREATE WITH GOUGO</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </FadeUp>
          </div>

        </div>
      </section>

      {/* ── NEW SECTION: POWERED BY CREATIVE DIRECTION ── */}
      <section className="w-full py-24 md:py-36 bg-[#151515] text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center mb-16">
          <FadeUp>
            <h2 className="font-display font-black text-white uppercase leading-tight tracking-tight text-2xl md:text-5xl mb-6">
              POWERED BY CREATIVE DIRECTION AND NEXT-GENERATION TECHNOLOGIES
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-white/70 font-body text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
              We combine artistic vision, animation expertise, and emerging technologies to create powerful visual stories.
            </p>
          </FadeUp>
        </div>

        {/* Endless scrolling tiles of moto.mp4 */}
        <div className="w-full">
          <Marquee speed={35}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((idx) => (
              <div key={idx} className="w-[280px] md:w-[360px] aspect-[9/16] shrink-0 mx-3 rounded-2xl overflow-hidden bg-black/40 border border-white/10 relative group">
                <video
                  src="/moto.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </section>

      {/* ── FEATURED WORK ─────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36">
        <div className="flex justify-between items-end mb-16">
          <FadeUp>
            <h2 className="font-display font-black text-navy uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(48px, 9vw, 130px)" }}>
              Projets D'animation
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

      {/* ── SERVICES PREVIEW ──────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36 bg-off-white/40 border-y border-navy/10">
        <div className="flex justify-between items-end mb-16">
          <FadeUp>
            <h2 className="font-display font-black text-navy uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(48px, 9vw, 130px)" }}>
              Nos Expertises
            </h2>
          </FadeUp>
          <FadeUp>
            <Link to="/services" className="font-body text-navy font-bold text-sm tracking-widest uppercase link-line hover:text-navy/70">
              Voir les offres →
            </Link>
          </FadeUp>
        </div>

        <div className="divide-y divide-navy/15">
          {SERVICES.map((s, i) => (
            <FadeUp key={s.slug} delay={i * 0.07}>
              <Link
                to="/services"
                className="group flex items-center justify-between py-8 md:py-10 hover:bg-navy/5 hover:-mx-4 hover:px-4 rounded-xl transition-all duration-500"
                data-testid={`home-service-${s.slug}`}
              >
                <div className="flex items-baseline gap-5 md:gap-10">
                  <span className="text-navy/50 text-lg font-body font-bold shrink-0">{s.num}</span>
                  <span className="font-display font-extrabold text-navy text-3xl md:text-5xl tracking-tight group-hover:text-navy/75 transition-all duration-300 leading-tight">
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

      {/* ── PROCESS EN 3 TEMPS (Méthode B2B) ──────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36 bg-navy text-white">
        <div className="max-w-6xl mx-auto">
          <FadeUp>
            <span className="font-display font-bold uppercase text-white/40 text-xs tracking-[0.45em] block mb-4">Notre Méthode de travail</span>
            <h2 className="font-display font-black text-white uppercase leading-none tracking-tight mb-16"
              style={{ fontSize: "clamp(36px, 6vw, 80px)" }}>
              Cadré, Maîtrisé, Fast-Track.
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <FadeUp delay={0.1}>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/35 transition-all duration-500 relative h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif italic text-cyan text-4xl">01</span>
                    <span className="text-cyan font-bold text-xl md:hidden">↓</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-2xl uppercase mb-4">Immersion & Brief</h3>
                  <p className="text-white/70 font-body text-base leading-relaxed">
                    Cadrage ultra-rapide de vos enjeux et de votre audience. Écriture du script et validation de l'orientation artistique dès les premiers jours.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/10 text-cyan text-xs tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                  <span>Val-ajoutée : Cadrage 360° & Direction dédiée</span>
                  <span className="hidden md:inline-block text-cyan text-lg">→</span>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/35 transition-all duration-500 relative h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif italic text-cyan text-4xl">02</span>
                    <span className="text-cyan font-bold text-xl md:hidden">↓</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-2xl uppercase mb-4">Sprint Créatif & Animation</h3>
                  <p className="text-white/70 font-body text-base leading-relaxed">
                    Storyboard illustré plan par plan et production dynamique des séquences animées avec des points d'étape réguliers.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/10 text-cyan text-xs tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                  <span>Val-ajoutée : Production agile & Itérations directes</span>
                  <span className="hidden md:inline-block text-cyan text-lg">→</span>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/35 transition-all duration-500 relative h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif italic text-cyan text-4xl">03</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-2xl uppercase mb-4">Finalisation & Multiformats</h3>
                  <p className="text-white/70 font-body text-base leading-relaxed">
                    Sound design percutant, étalonnage et déclinaison express dans tous vos formats de diffusion (web, réseaux, événementiel).
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/10 text-cyan text-xs tracking-wider uppercase font-mono font-bold">
                  Val-ajoutée : Livrables clefs en main prêts à diffuser
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── STATS + TÉMOIGNAGE ────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-36 bg-off-white/40 border-y border-navy/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Stats Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6">
            {STATS.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.08}>
                <div className="p-6 bg-white rounded-2xl border border-navy/5 shadow-sm text-center">
                  <div className="font-display font-black text-navy leading-none mb-2" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <p className="text-navy/60 font-display font-extrabold text-xs uppercase tracking-widest">{s.label}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Testimonial Column */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.2}>
              <div className="p-10 rounded-2xl bg-navy text-white relative overflow-hidden shadow-xl">
                <div className="absolute top-6 right-8 text-white/10 font-serif text-[120px] leading-none pointer-events-none">“</div>
                <blockquote className="relative z-10 font-body font-medium text-lg md:text-xl leading-relaxed text-white/90 mb-8">
                  "GouGo Studio a su capter nos enjeux business complexes et les transformer en une vidéo animée ultra impactante. Notre taux de conversion sur la landing page de notre produit a augmenté de 35% suite à la diffusion du film."
                </blockquote>
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-cyan flex items-center justify-center font-display font-black text-navy text-lg shadow-inner">
                    MR
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-base">Marc Riviere</h4>
                    <p className="text-gg-cyan text-xs tracking-wider uppercase font-semibold">Directeur Marketing — Nova Brand</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL (Conversion B2B) ────────────────── */}
      <section ref={ctaRef} className="px-6 md:px-12 py-24 md:py-36 text-center relative overflow-hidden bg-off-white/40">
        <motion.div style={{ scale: 1 }}>
          <FadeUp>
            <p className="font-display font-extrabold text-navy/60 text-lg uppercase tracking-widest mb-4">Votre histoire mérite mieux qu'un template.</p>
            <h2 className="font-display font-black text-navy leading-none tracking-tight mb-6"
              style={{ fontSize: "clamp(32px, 6vw, 88px)" }}>
              Parlons de votre projet
            </h2>
            <p className="text-navy/75 font-body font-semibold text-base mb-10 max-w-xl mx-auto">
              Réponse assurée sous 24h. Nous étudions votre brief pour vous proposer une première estimation budgétaire et créative sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Magnetic>
                <Link to="/contact" className="btn-pill btn-pill-navy text-base px-10 py-4" data-testid="home-final-cta">
                  Démarrer un projet →
                </Link>
              </Magnetic>
              <a href="mailto:hello@gougo.studio" className="font-display font-bold text-navy hover:text-navy/60 transition-colors tracking-wide text-sm underline decoration-2 underline-offset-4">
                hello@gougo.studio
              </a>
            </div>
          </FadeUp>
        </motion.div>
      </section>
    </div>
  );
};

// ── Reusable Work Card ──────────────────────────────
const WorkCard = ({ item, aspect }) => (
  <Link
    to="/work"
    className="group block relative overflow-hidden rounded-xl bg-off-white card-hover"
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
    <div className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 bg-white rounded-tl-xl" />

    <div className="absolute bottom-0 left-0 p-5 md:p-6">
      <p className="text-white/50 text-[10px] uppercase tracking-[0.28em] mb-1 font-body">{item.client} — {item.type}</p>
      <h3 className="font-display font-bold text-white tracking-tight leading-tight group-hover:text-white/80 transition-all duration-300"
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
