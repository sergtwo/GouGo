import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeUp, LineReveal } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { PROCESS_STEPS } from "../lib/data";

const Process = () => (
  <div className="bg-[#ffcc00] grain min-h-screen">
    {/* ── HERO ── */}
    <section className="px-6 md:px-12 pt-40 pb-24 border-b border-navy/15">
      <LineReveal>
        <h1
          className="font-display font-extrabold uppercase text-navy leading-none tracking-tighter"
          style={{ fontSize: "clamp(64px, 14vw, 200px)" }}
        >
          Process
        </h1>
      </LineReveal>
      <FadeUp delay={0.3} className="mt-8 max-w-2xl">
        <p className="font-body text-navy font-semibold text-lg md:text-xl leading-relaxed">
          De l'immersion initiale à la livraison finale — une méthode rodée, transparente, 
          et centrée sur l'exigence créative à chaque étape.
        </p>
      </FadeUp>
    </section>

    {/* ── STEPS ── */}
    <section className="px-6 md:px-12 py-8">
      {PROCESS_STEPS.map((step, i) => (
        <FadeUp key={step.num} delay={i * 0.07}>
          <div className="group relative border-b border-white/[0.06] py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 hover:bg-white/[0.015] -mx-6 md:-mx-12 px-6 md:px-12 transition-colors duration-500">
            {/* Big number */}
            <div className="md:col-span-2 flex items-center">
              <span
                className="font-display font-extrabold text-white/[0.06] group-hover:text-white/[0.1] transition-colors duration-500 leading-none select-none"
                style={{ fontSize: "clamp(72px, 12vw, 160px)" }}
              >
                {step.num}
              </span>
            </div>

            {/* Content */}
            <div className="md:col-span-7 flex flex-col justify-center">
              <h2
                className="font-display font-bold uppercase text-white tracking-tight leading-tight group-hover:text-gg-cyan transition-colors duration-300 mb-4"
                style={{ fontSize: "clamp(24px, 4vw, 54px)" }}
              >
                {step.title}
              </h2>
              <p className="font-body text-white/50 text-base leading-relaxed">
                {step.desc}
              </p>
            </div>

            {/* Duration badge */}
            <div className="md:col-span-3 flex items-center md:justify-end">
              <div className="border border-white/[0.12] rounded-full px-5 py-2.5 group-hover:border-gg-cyan/40 transition-colors duration-400">
                <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-display font-semibold mb-0.5">
                  Durée estimée
                </p>
                <p className="font-serif italic text-white/60 text-sm group-hover:text-gg-cyan transition-colors duration-400">
                  {step.duration}
                </p>
              </div>
            </div>

            {/* Connector line */}
            {i < PROCESS_STEPS.length - 1 && (
              <motion.div
                className="absolute left-6 md:left-12 bottom-0 w-[1px] h-0 bg-gg-cyan/30"
                whileInView={{ height: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ top: "100%" }}
              />
            )}
          </div>
        </FadeUp>
      ))}
    </section>

    {/* ── TOTAL TIME ── */}
    <section className="px-6 md:px-12 py-16 border-y border-white/[0.06] bg-navy/40">
      <FadeUp>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-body text-white/40 text-sm uppercase tracking-widest">
            Durée totale estimée (projet standard)
          </p>
          <p className="font-serif italic text-gg-cyan text-2xl md:text-3xl">
            10 à 14 semaines
          </p>
        </div>
      </FadeUp>
    </section>

    {/* ── CTA ── */}
    <section className="px-6 md:px-12 py-24 md:py-40">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-8">
          <LineReveal>
            <p
              className="font-display font-extrabold uppercase text-navy leading-none tracking-tight"
              style={{ fontSize: "clamp(32px, 5.5vw, 76px)" }}
            >
              Prêt à démarrer votre projet ?
            </p>
          </LineReveal>
          <FadeUp delay={0.2} className="mt-8">
            <p className="font-body text-navy/80 text-lg leading-relaxed max-w-xl">
              Envoyez-nous votre brief — on vous répond sous 48h avec une première vision créative.
            </p>
          </FadeUp>
        </div>
        <div className="md:col-span-4 flex items-center md:justify-end">
          <FadeUp delay={0.3}>
            <Magnetic>
              <Link to="/contact" className="btn-pill btn-pill-gradient" data-testid="process-contact-cta">
                Envoyer notre brief →
              </Link>
            </Magnetic>
          </FadeUp>
        </div>
      </div>
    </section>
  </div>
);

export default Process;
