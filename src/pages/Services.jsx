import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FadeUp, LineReveal } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { SERVICES } from "../lib/data";

const Services = () => {
  const [active, setActive] = useState(null);

  return (
    <div className="bg-[#ffcc00] grain min-h-screen">
      {/* ── HERO ── */}
      <section className="px-6 md:px-12 pt-40 pb-20 border-b border-white/[0.06]">
        <LineReveal>
          <h1
            className="font-display font-extrabold uppercase text-white leading-none tracking-tighter"
            style={{ fontSize: "clamp(64px, 14vw, 200px)" }}
          >
            Services
          </h1>
        </LineReveal>
        <FadeUp delay={0.3} className="mt-8 md:mt-12 max-w-2xl">
          <p className="font-body text-navy font-semibold text-lg md:text-xl leading-relaxed">
            Du concept à la livraison, une approche créative et flexible centrée sur 
            la narration, la direction artistique et l'exigence de finition.
          </p>
        </FadeUp>
      </section>

      {/* ── ACCORDION LIST ── */}
      <section className="px-6 md:px-12 py-4">
        {SERVICES.map((s, i) => (
          <div key={s.slug} className="border-b border-white/[0.07]">
            <button
              onClick={() => setActive(active === s.slug ? null : s.slug)}
              data-testid={`service-toggle-${s.slug}`}
              className="group w-full text-left py-8 md:py-10 flex items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-start md:items-center gap-5 md:gap-10 flex-1">
                <span className="font-serif italic text-white/25 text-base shrink-0 mt-1 md:mt-0">
                  {s.num}
                </span>
                <div>
                  <span
                    className="font-display font-bold uppercase text-white leading-tight tracking-tight group-hover:text-gg-cyan transition-colors duration-300"
                    style={{ fontSize: "clamp(22px, 4vw, 54px)" }}
                  >
                    {s.title}
                  </span>
                  <p className="font-serif italic text-white/35 text-base mt-1 hidden md:block">
                    {s.accent}
                  </p>
                </div>
              </div>
              <motion.span
                animate={{ rotate: active === s.slug ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-white/40 text-3xl shrink-0 mt-1 md:mt-0 group-hover:text-gg-cyan"
              >
                +
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {active === s.slug && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                  data-testid={`service-content-${s.slug}`}
                >
                  <div className="pb-12 md:pb-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pl-0 md:pl-[calc(40px+2.5rem)]">
                    {/* Description */}
                    <div className="md:col-span-5">
                      <p className="font-body text-navy text-lg leading-relaxed mb-8">
                        {s.description}
                      </p>
                      <div>
                        <p className="font-display font-bold uppercase text-navy/60 text-xs tracking-[0.4em] mb-4">
                          Livrables
                        </p>
                        <ul className="flex flex-col gap-2">
                          {s.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-3 text-navy font-body text-base">
                              <span className="text-gg-magenta mt-1 text-xs shrink-0">—</span>
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Magnetic className="mt-10">
                        <Link
                          to="/contact"
                          className="btn-pill btn-pill-gradient"
                          data-testid={`service-cta-${s.slug}`}
                        >
                          Démarrer ce service →
                        </Link>
                      </Magnetic>
                    </div>

                    {/* Image */}
                    <div className="md:col-span-7">
                      <div className="aspect-[16/10] overflow-hidden rounded-sm">
                        <img
                          src={s.image}
                          alt={s.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="px-6 md:px-12 py-28 md:py-40 border-t border-navy/15 bg-[#ffcc00] mt-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at 70% 50%, rgba(219,0,200,0.08) 0%, transparent 70%)" }} />
        <FadeUp>
          <p className="gradient-text font-display font-extrabold text-2xl uppercase tracking-widest mb-4">Prêt à créer ?</p>
        </FadeUp>
        <LineReveal>
          <p
            className="font-display font-extrabold uppercase text-navy leading-none tracking-tight"
            style={{ fontSize: "clamp(36px, 7vw, 96px)" }}
          >
            Parlons de votre projet
          </p>
        </LineReveal>
        <FadeUp delay={0.25} className="mt-12">
          <Magnetic>
            <Link to="/contact" className="btn-pill btn-pill-navy" data-testid="services-contact-cta">
              Nous contacter →
            </Link>
          </Magnetic>
        </FadeUp>
      </section>
    </div>
  );
};

export default Services;
