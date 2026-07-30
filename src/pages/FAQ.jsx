import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeUp } from "../components/Reveal";
import Magnetic from "../components/Magnetic";

const FAQ = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Quel est votre budget minimum pour démarrer un projet ?",
      a: "Nous accompagnons des projets à partir de 5 000 €. Cela nous permet de garantir une direction artistique sur-mesure et le niveau d'exigence d'animation qui fait la réputation du studio."
    },
    {
      q: "Quels sont vos délais moyens de production ?",
      a: "Un projet standard prend généralement entre 2 et 6 semaines, de la phase d'immersion et d'écriture à la livraison finale de tous vos formats de diffusion."
    },
    {
      q: "À qui appartiennent les droits d'exploitation des créations ?",
      a: "Une fois le projet finalisé et réglé, l'intégralité des droits d'exploitation et de diffusion vous est cédée pour tous supports définis ensemble lors du brief."
    },
    {
      q: "Combien de phases de révisions sont incluses ?",
      a: "Notre process intègre 3 phases de retours collaboratives : après le script, après le storyboard/styleframes, et lors de la livraison de la première version animée."
    },
    {
      q: "Travaillez-vous entièrement à distance (remote) ?",
      a: "Oui, 100% de notre process est optimisé pour le travail collaboratif à distance : partages d'avancement réguliers sur Frame.io, points de validation en visioconférence et outils partagés."
    },
    {
      q: "Quels types de formats et de résolutions livrez-vous ?",
      a: "Nous livrons vos animations dans tous les formats souhaités : 16/9 (Horizontal), 9/16 (Vertical Reels/TikTok/Shorts), 1/1 (Square) en 4K UHD, ProRes, MP4 ou SVG/Lottie pour le web."
    }
  ];

  return (
    <div className="bg-white grain min-h-screen pt-32 pb-24">
      {/* HERO SECTION */}
      <section className="px-6 md:px-12 py-16 max-w-5xl mx-auto text-center">
        <FadeUp>
          <span className="font-display font-bold uppercase text-navy/40 text-xs tracking-[0.45em] block mb-4">
            Centre d'assistance
          </span>
          <h1
            className="font-display font-black text-navy uppercase leading-none tracking-tight mb-8"
            style={{ fontSize: "clamp(48px, 8vw, 110px)" }}
          >
            F.A.Q PRO
          </h1>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="font-body text-navy/75 font-medium text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Toutes les réponses à vos questions sur nos modalités de collaboration, nos exigences de production et le déroulement de nos projets d'animation.
          </p>
        </FadeUp>
      </section>

      {/* ACCORDION SECTION */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto my-12">
        <div className="divide-y divide-navy/15 border-y border-navy/15">
          {faqs.map((faq, index) => (
            <FadeUp key={index} delay={index * 0.05}>
              <div className="py-8">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center text-left gap-6 group cursor-pointer"
                >
                  <span className="font-display font-bold text-navy text-xl md:text-2xl group-hover:text-navy/60 transition-colors">
                    {faq.q}
                  </span>
                  <span
                    className="text-navy text-2xl font-bold transition-transform duration-300 transform shrink-0"
                    style={{ transform: activeFaq === index ? "rotate(45deg)" : "rotate(0deg)" }}
                  >
                    +
                  </span>
                </button>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: activeFaq === index ? "auto" : 0,
                    opacity: activeFaq === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="mt-5 text-navy/75 font-body text-base md:text-lg leading-relaxed max-w-3xl">
                    {faq.a}
                  </p>
                </motion.div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-12 pt-16 pb-12 text-center">
        <FadeUp>
          <p className="font-display font-bold text-navy text-sm uppercase tracking-widest mb-4">
            Vous avez une question spécifique ?
          </p>
          <h2
            className="font-display font-black text-navy leading-none tracking-tight mb-8"
            style={{ fontSize: "clamp(32px, 5vw, 64px)" }}
          >
            Échangeons directement
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Magnetic>
              <Link to="/contact" className="btn-pill btn-pill-navy text-base px-10 py-4">
                Démarrer un projet →
              </Link>
            </Magnetic>
            <a
              href="mailto:hello@gougo.studio"
              className="font-display font-bold text-navy hover:text-navy/60 transition-colors tracking-wide text-sm underline decoration-2 underline-offset-4"
            >
              hello@gougo.studio
            </a>
          </div>
        </FadeUp>
      </section>
    </div>
  );
};

export default FAQ;
