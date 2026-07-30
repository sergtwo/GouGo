import { Link } from "react-router-dom";
import { FadeUp, LineReveal } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { FORMATS } from "../lib/data";

const Formats = () => (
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
          Formats
        </h1>
      <FadeUp delay={0.3} className="mt-8 max-w-2xl">
        <p className="font-body text-navy font-semibold text-lg md:text-xl leading-relaxed">
          Nous produisons 7 types de contenus animés, des documentaires immersifs 
          aux boucles social media — chaque format pensé pour son audience et sa diffusion.
        </p>
      </FadeUp>
    </section>

    {/* ── FORMATS LIST ── */}
    <section className="px-6 md:px-12 py-4">
      {FORMATS.map((f, i) => (
        <FadeUp key={f.num} delay={i * 0.07}>
          <div className="group border-b border-navy/15 py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 hover:bg-navy/5 -mx-6 md:-mx-12 px-6 md:px-12 transition-colors duration-500">
            {/* Number */}
            <div className="md:col-span-1 flex items-start">
              <span className="font-serif italic text-navy/40 text-xl">{f.num}</span>
            </div>

            {/* Content */}
            <div className="md:col-span-7">
              <h2
                className="font-display font-bold uppercase text-navy leading-tight tracking-tight group-hover:opacity-60 transition-opacity duration-500 mb-4"
                style={{ fontSize: "clamp(22px, 3.5vw, 48px)" }}
              >
                {f.title}
              </h2>
              <p className="font-body text-navy/70 text-base leading-relaxed">
                {f.desc}
              </p>
            </div>

            {/* Tags */}
            <div className="md:col-span-4 flex flex-wrap content-start gap-2 md:justify-end">
              {f.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-navy/20 text-navy/60 text-[11px] uppercase tracking-widest font-display font-semibold group-hover:border-navy/35 group-hover:text-navy/40 transition-all duration-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </FadeUp>
      ))}
    </section>

    {/* ── STRIP ── */}
    <div className="border-y border-navy/15 py-5 overflow-hidden my-8">
      <div className="flex items-center gap-16 marquee-track" style={{ animationDuration: "30s" }}>
        {Array(6).fill("Animation — Motion Design — Character Design — Récit Visuel").map((t, i) => (
          <span key={i} className="font-display font-bold uppercase text-navy/10 text-3xl tracking-tight whitespace-nowrap">
            {t}
          </span>
        ))}
      </div>
    </div>

    {/* ── CTA ── */}
    <section className="px-6 md:px-12 py-28 md:py-40 border-t border-navy/15 bg-off-white">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <FadeUp>
          <p className="font-display font-extrabold text-navy/70 text-2xl uppercase tracking-widest mb-3">Votre format, notre expertise</p>
          <LineReveal>
            <p
              className="font-display font-extrabold uppercase text-navy leading-none tracking-tight"
              style={{ fontSize: "clamp(32px, 5.5vw, 76px)" }}
            >
              Quel projet avez-vous en tête ?
            </p>
          </LineReveal>
        </FadeUp>
        <FadeUp delay={0.2}>
          <Magnetic>
            <Link to="/contact" className="btn-pill btn-pill-navy" data-testid="formats-contact-cta">
              Nous en parler →
            </Link>
          </Magnetic>
        </FadeUp>
      </div>
    </section>
  </div>
);

export default Formats;
