import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeUp, LineReveal } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { PROCESS_STEPS } from "../lib/data";

const Process = () => (
  <div className="bg-white grain min-h-screen">
    {/* ── HERO ── */}
    <section className="px-6 md:px-12 pt-40 pb-24 border-b border-navy/15">
        <h1
          className="font-display font-black leading-[0.85] tracking-tighter uppercase"
          style={{
            fontSize: "clamp(80px, 17vw, 240px)",
            color: "transparent",
            WebkitTextStroke: "4px #17164D",
          }}
        >
          Process
        </h1>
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
          <div className="group relative border-b border-navy/15 py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 hover:bg-navy/5 -mx-6 md:-mx-12 px-6 md:px-12 transition-colors duration-500">
            {/* Big number */}
            <div className="md:col-span-2 flex items-center">
              <span
                className="font-display font-extrabold text-navy/10 group-hover:text-navy/15 transition-colors duration-500 leading-none select-none"
                style={{ fontSize: "clamp(72px, 12vw, 160px)" }}
              >
                {step.num}
              </span>
            </div>

            {/* Content */}
            <div className="md:col-span-7 flex flex-col justify-center">
              <h2
                className="font-display font-bold uppercase text-navy tracking-tight leading-tight group-hover:opacity-60 transition-opacity duration-500 mb-4"
                style={{ fontSize: "clamp(24px, 4vw, 54px)" }}
              >
                {step.title}
              </h2>
              <p className="font-body text-navy/70 text-base leading-relaxed">
                {step.desc}
              </p>
            </div>

            {/* Duration badge */}
            <div className="md:col-span-3 flex items-center md:justify-end">
              <div className="border border-navy/20 rounded-full px-5 py-2.5 group-hover:border-navy/40 transition-colors duration-500">
                <p className="text-navy/60 text-[10px] uppercase tracking-[0.3em] font-display font-semibold mb-0.5">
                  Durée estimée
                </p>
                <p className="font-serif italic text-navy/80 text-sm group-hover:text-navy/50 transition-colors duration-500">
                  {step.duration}
                </p>
              </div>
            </div>

            {/* Connector line */}
            {i < PROCESS_STEPS.length - 1 && (
              <motion.div
                className="absolute left-6 md:left-12 bottom-0 w-[1px] h-0 bg-cyan/40"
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
    <section className="px-6 md:px-12 py-16 border-y border-navy/15 bg-navy/5">
      <FadeUp>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-body text-navy/60 text-sm uppercase tracking-widest">
            Durée totale estimée (projet standard)
          </p>
          <p className="font-serif italic text-cyan text-2xl md:text-3xl">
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
