import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeUp, LineReveal } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { WORK_ITEMS } from "../lib/data";

const ALL_TYPES = ["Tous", ...Array.from(new Set(WORK_ITEMS.map((w) => w.type)))];

const Work = () => {
  const [filter, setFilter] = useState("Tous");

  const filtered = filter === "Tous" ? WORK_ITEMS : WORK_ITEMS.filter((w) => w.type === filter);

  return (
    <div className="bg-[#ffcc00] grain min-h-screen">
      {/* ── HERO ── */}
      <section className="px-6 md:px-12 pt-40 pb-16 border-b border-navy/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <LineReveal>
              <h1
                className="font-display font-extrabold uppercase text-navy leading-none tracking-tighter"
                style={{ fontSize: "clamp(64px, 14vw, 200px)" }}
              >
                Work
              </h1>
            </LineReveal>
          </div>
          <FadeUp delay={0.3}>
            <p className="text-navy font-semibold text-lg max-w-sm leading-relaxed font-body">
              {WORK_ITEMS.length} projets — films d'animation, séries, publicités, documentaires et formats courts.
            </p>
          </FadeUp>
        </div>

        {/* Filter tabs */}
        <FadeUp delay={0.4} className="mt-10 flex flex-wrap gap-2">
          {ALL_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              data-testid={`filter-${t.toLowerCase().replace(/\s/g, "-")}`}
              className={`px-5 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-display font-bold border transition-all duration-300 ${
                filter === t
                  ? "bg-navy border-navy text-white"
                  : "border-navy/20 text-navy hover:border-navy hover:bg-navy/5"
              }`}
            >
              {t}
            </button>
          ))}
        </FadeUp>
      </section>

      {/* ── BENTO GRID ── */}
      <section className="px-6 md:px-12 py-10 md:py-14">
        <motion.div
          className="grid grid-cols-12 gap-4 md:gap-6"
          layout
        >
          {filtered.map((item, i) => {
            // Alternating column spans for editorial bento look
            const spans = [
              "col-span-12 md:col-span-8",
              "col-span-12 md:col-span-4",
              "col-span-12 md:col-span-5",
              "col-span-12 md:col-span-7",
              "col-span-12 md:col-span-6",
              "col-span-12 md:col-span-6",
              "col-span-12 md:col-span-7",
              "col-span-12 md:col-span-5",
            ];
            const aspects = [
              "aspect-[4/3]",
              "aspect-square",
              "aspect-[4/3]",
              "aspect-[16/9]",
              "aspect-[4/3]",
              "aspect-[3/2]",
              "aspect-[16/9]",
              "aspect-square",
            ];
            const span = spans[i % spans.length];
            const aspect = aspects[i % aspects.length];

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={span}
              >
                <div
                  className="group relative overflow-hidden rounded-sm bg-navy/20 cursor-none"
                  data-cursor="view"
                  data-testid={`work-item-${item.id}`}
                >
                  <div className={`${aspect} overflow-hidden`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.07] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
                  </div>

                  {/* Accent bar on hover */}
                  <div
                    className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: item.accent }}
                  />

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 p-5 md:p-7 w-full">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-white/35 text-[10px] uppercase tracking-[0.3em] mb-1.5 font-body">
                          {item.client}
                        </p>
                        <h2
                          className="font-display font-bold text-white tracking-tight leading-tight group-hover:text-gg-cyan transition-colors duration-300"
                          style={{ fontSize: "clamp(18px, 2.5vw, 34px)" }}
                        >
                          {item.title}
                        </h2>
                        <p className="text-white/30 text-xs uppercase tracking-widest mt-1 font-body">
                          {item.type}
                        </p>
                      </div>
                      <span className="text-white/20 font-mono text-xs tracking-wider">{item.year}</span>
                    </div>
                  </div>

                  {/* Overlay on hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center"
                    style={{ background: `${item.accent}08` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-32 text-white/30 font-body">
            Aucun projet dans cette catégorie.
          </div>
        )}
      </section>

      {/* ── CTA ── */}
      <section className="px-6 md:px-12 py-24 border-t border-navy/15 bg-off-white">
        <FadeUp className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <p className="font-display font-extrabold uppercase text-navy text-2xl tracking-tight">
            Vous avez un projet similaire ?
          </p>
          <Magnetic>
            <Link to="/contact" className="btn-pill btn-pill-gradient" data-testid="work-contact-cta">
              Démarrer un projet →
            </Link>
          </Magnetic>
        </FadeUp>
      </section>
    </div>
  );
};

export default Work;
