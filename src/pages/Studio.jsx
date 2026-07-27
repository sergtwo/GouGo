import { Link } from "react-router-dom";
import { FadeUp, LineReveal } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { TEAM, VALUES } from "../lib/data";

const Studio = () => (
  <div className="bg-[#ffcc00] grain min-h-screen">
    {/* ── HERO ── */}
    <section className="px-6 md:px-12 pt-40 pb-24 border-b border-navy/15">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-8">
          <LineReveal>
            <h1
              className="font-display font-extrabold uppercase text-navy leading-none tracking-tighter"
              style={{ fontSize: "clamp(64px, 14vw, 200px)" }}
            >
              Studio
            </h1>
          </LineReveal>
        </div>
        <div className="md:col-span-4 flex flex-col justify-end pb-3">
          <FadeUp delay={0.3}>
            <p className="font-body text-navy font-semibold text-lg md:text-xl leading-relaxed">
              Studio de création d'animation & production de récits visuels, 
              basé à Paris depuis 2017.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>

    {/* ── MANIFESTO ── */}
    <section className="px-6 md:px-12 py-24 md:py-36 border-b border-navy/15">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        <div className="md:col-span-1">
          <FadeUp>
            <span className="font-display font-bold uppercase text-navy/40 text-xs tracking-[0.45em]">
              Approche
            </span>
          </FadeUp>
        </div>
        <div className="md:col-span-11">
          <LineReveal>
            <p
              className="font-display font-extrabold uppercase text-navy leading-[1.08] tracking-tight"
              style={{ fontSize: "clamp(24px, 4.5vw, 64px)" }}
            >
              Gougo Studio crée des œuvres originales
            </p>
          </LineReveal>
          <LineReveal delay={0.1}>
            <p
              className="font-display font-extrabold uppercase leading-[1.08] tracking-tight text-navy/60"
            >
              et accompagne marques & créateurs
            </p>
          </LineReveal>
          <LineReveal delay={0.2}>
            <p
              className="font-display font-extrabold uppercase leading-[1.08] tracking-tight text-navy"
              style={{ fontSize: "clamp(24px, 4.5vw, 64px)" }}
            >
              dans la conception de récits animés.
            </p>
          </LineReveal>

          <FadeUp delay={0.35} className="mt-12">
            <p className="font-body text-navy/90 text-lg md:text-xl leading-relaxed max-w-2xl">
              Notre approche combine écriture, direction artistique, design graphique et animation 
              afin de donner vie à des univers originaux adaptés aux nouveaux formats de communication. 
              La technologie accompagne la création — mais l'histoire reste au cœur du projet.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>

    {/* ── VALUES ── */}
    <section className="px-6 md:px-12 py-24 md:py-36 border-b border-navy/15">
      <FadeUp className="mb-16">
        <p className="gradient-text font-display font-extrabold text-2xl uppercase tracking-widest">Nos valeurs</p>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {VALUES.map((v, i) => (
          <FadeUp key={v.num} delay={i * 0.08} className="bg-off-white/40 border border-navy/15 rounded-2xl p-8 md:p-12 hover:bg-[#ffcc00] transition-colors duration-500 group">
            <div className="flex items-start gap-5 mb-5">
              <span className="font-display font-bold text-navy/40 text-3xl">{v.num}</span>
              <h3
                className="font-display font-bold uppercase text-navy tracking-tight leading-tight group-hover:gradient-text transition-all duration-300"
                style={{ fontSize: "clamp(20px, 2.5vw, 32px)" }}
              >
                {v.title}
              </h3>
            </div>
            <p className="font-body text-navy/80 text-base leading-relaxed pl-[calc(32px+1.25rem)]">
              {v.desc}
            </p>
          </FadeUp>
        ))}
      </div>
    </section>

    {/* ── TEAM ── */}
    <section className="px-6 md:px-12 py-24 md:py-36 bg-navy border-b border-navy/15 relative overflow-hidden rounded-2xl mx-6 md:mx-12 my-12">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #00D9E8 0%, transparent 70%)" }} />
      <FadeUp className="mb-16">
        <p className="gradient-text font-display font-extrabold text-2xl uppercase tracking-widest">L'équipe</p>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative z-10">
        {TEAM.map((member, i) => (
          <FadeUp key={member.name} delay={i * 0.12}>
            <div className="group">
              <div className="aspect-[3/4] overflow-hidden rounded-xl mb-5 bg-[#ffcc00]/10">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  data-cursor="view"
                />
              </div>
              <h3 className="font-display font-bold text-white text-2xl tracking-tight mb-1">
                {member.name}
              </h3>
              <p className="gradient-text font-body text-sm font-semibold">{member.role}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="px-6 md:px-12 py-24 md:py-36">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <FadeUp>
          <LineReveal>
            <p
              className="font-display font-extrabold uppercase text-navy leading-none tracking-tight"
              style={{ fontSize: "clamp(32px, 5.5vw, 76px)" }}
            >
              Travaillons ensemble
            </p>
          </LineReveal>
        </FadeUp>
        <FadeUp delay={0.2}>
          <Magnetic>
            <Link to="/contact" className="btn-pill btn-pill-gradient" data-testid="studio-contact-cta">
              Démarrer un projet →
            </Link>
          </Magnetic>
        </FadeUp>
      </div>
    </section>
  </div>
);

export default Studio;
