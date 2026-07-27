import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp, LineReveal } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { PROJECT_TYPES, BUDGETS, TIMELINES } from "../lib/data";

const ChoiceBtn = ({ options, value, onChange, name }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((opt) => (
      <button
        key={opt}
        type="button"
        onClick={() => onChange(opt === value ? "" : opt)}
        data-testid={`contact-${name}-${opt.replace(/\s|[^a-zA-Z]/g, "-").toLowerCase()}`}
        className={`px-4 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-display font-semibold border transition-all duration-300 ${
          value === opt
            ? "bg-gg-cyan border-gg-cyan text-charcoal"
            : "border-white/15 text-white/45 hover:border-white/35 hover:text-white"
        }`}
      >
        {opt}
      </button>
    ))}
  </div>
);

const Contact = () => {
  const [form, setForm] = useState({
    type: "", budget: "", timeline: "",
    description: "", name: "", email: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="bg-charcoal grain min-h-screen">
      {/* ── HERO ── */}
      <section className="px-6 md:px-12 pt-40 pb-24 border-b border-white/[0.06]">
        <LineReveal>
          <h1
            className="font-display font-extrabold uppercase text-white leading-none tracking-tighter"
            style={{ fontSize: "clamp(48px, 11vw, 160px)" }}
          >
            Parlons de
          </h1>
        </LineReveal>
        <LineReveal delay={0.12}>
          <h1
            className="font-display font-extrabold uppercase leading-none tracking-tighter"
            style={{
              fontSize: "clamp(48px, 11vw, 160px)",
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.22)",
            }}
          >
            votre projet
          </h1>
        </LineReveal>
        <FadeUp delay={0.3} className="mt-8">
          <p className="font-body text-white/45 text-base leading-relaxed max-w-md">
            Remplissez ce brief et nous vous répondons sous 48h avec une première vision créative — sans engagement.
          </p>
        </FadeUp>
      </section>

      {/* ── FORM ── */}
      <section className="px-6 md:px-12 py-20 md:py-28">
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
              className="max-w-3xl"
              data-testid="contact-form"
            >
              {/* Type */}
              <FadeUp className="mb-14">
                <label className="block font-display font-bold uppercase text-white/30 text-[10px] tracking-[0.4em] mb-5">
                  Type de projet
                </label>
                <ChoiceBtn
                  options={PROJECT_TYPES}
                  value={form.type}
                  onChange={(v) => setForm({ ...form, type: v })}
                  name="type"
                />
              </FadeUp>

              {/* Budget */}
              <FadeUp delay={0.05} className="mb-14">
                <label className="block font-display font-bold uppercase text-white/30 text-[10px] tracking-[0.4em] mb-5">
                  Budget indicatif
                </label>
                <ChoiceBtn
                  options={BUDGETS}
                  value={form.budget}
                  onChange={(v) => setForm({ ...form, budget: v })}
                  name="budget"
                />
              </FadeUp>

              {/* Timeline */}
              <FadeUp delay={0.1} className="mb-14">
                <label className="block font-display font-bold uppercase text-white/30 text-[10px] tracking-[0.4em] mb-5">
                  Délai souhaité
                </label>
                <ChoiceBtn
                  options={TIMELINES}
                  value={form.timeline}
                  onChange={(v) => setForm({ ...form, timeline: v })}
                  name="timeline"
                />
              </FadeUp>

              {/* Description */}
              <FadeUp delay={0.12} className="mb-10">
                <label
                  htmlFor="contact-description"
                  className="block font-display font-bold uppercase text-white/30 text-[10px] tracking-[0.4em] mb-5"
                >
                  Décrivez votre projet
                </label>
                <textarea
                  id="contact-description"
                  rows={5}
                  className="brief-input resize-none"
                  placeholder="Parlez-nous de votre idée, vos enjeux, votre audience..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  data-testid="contact-description"
                  required
                />
              </FadeUp>

              {/* Name & Email */}
              <FadeUp delay={0.15} className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display font-bold uppercase text-white/30 text-[10px] tracking-[0.4em] mb-4"
                  >
                    Nom / Société
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="brief-input"
                    placeholder="Votre nom ou celui de votre société"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    data-testid="contact-name"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display font-bold uppercase text-white/30 text-[10px] tracking-[0.4em] mb-4"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="brief-input"
                    placeholder="hello@votresociete.fr"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    data-testid="contact-email"
                    required
                  />
                </div>
              </FadeUp>

              {/* Submit */}
              <FadeUp delay={0.2}>
                <Magnetic>
                  <button
                    type="submit"
                    data-testid="contact-submit"
                    disabled={loading}
                    className="btn-pill btn-pill-cyan relative overflow-hidden px-10 py-4 text-sm"
                  >
                    {loading ? (
                      <span className="flex items-center gap-3">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          className="block w-4 h-4 border-2 border-charcoal/40 border-t-charcoal rounded-full"
                        />
                        Envoi en cours...
                      </span>
                    ) : (
                      "Envoyer notre brief →"
                    )}
                  </button>
                </Magnetic>
              </FadeUp>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl py-20"
              data-testid="contact-success"
            >
              <div className="w-16 h-16 rounded-full bg-gg-cyan/10 border border-gg-cyan/30 flex items-center justify-center mb-8">
                <span className="text-gg-cyan text-2xl">✓</span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-white text-4xl md:text-5xl tracking-tight leading-none mb-5">
                Brief reçu !
              </h2>
              <p className="font-body text-white/50 text-base leading-relaxed">
                Merci pour votre message. Notre équipe vous répond sous 48h avec une première vision créative. À bientôt !
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ── CONTACT INFO ── */}
      <section className="px-6 md:px-12 py-16 border-t border-white/[0.06] bg-navy/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { label: "Email", value: "hello@gougo.studio", href: "mailto:hello@gougo.studio" },
            { label: "Localisation", value: "Paris, France", href: null },
            { label: "Réseaux", value: "@gougo.studio", href: "https://instagram.com" },
          ].map((c) => (
            <FadeUp key={c.label}>
              <p className="font-display font-bold uppercase text-white/25 text-[10px] tracking-[0.4em] mb-3">
                {c.label}
              </p>
              {c.href ? (
                <a
                  href={c.href}
                  className="font-body text-white/70 hover:text-white transition-colors duration-300 link-line w-fit block"
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {c.value}
                </a>
              ) : (
                <p className="font-body text-white/70">{c.value}</p>
              )}
            </FadeUp>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
