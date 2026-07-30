import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FadeUp } from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { WORK_ITEMS } from "../lib/data";


const Carousel3D = ({ items }) => {
  const containerRef = useRef(null);
  const [rotationY, setRotationY] = useState(0);

  const total = items.length;
  const radius = window.innerWidth < 768 ? 320 : 650;

  const handleNavigate = (direction) => {
    const anglePerItem = 360 / total;
    if (direction === "left") {
      setRotationY((prev) => prev + anglePerItem);
    } else {
      setRotationY((prev) => prev - anglePerItem);
    }
  };

  // Reset rotation when items (filter) change
  useEffect(() => {
    setRotationY(0);
  }, [items]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      const anglePerItem = 360 / total;
      if (total <= 1) return;
      if (e.key === "ArrowLeft") {
        setRotationY((prev) => prev + anglePerItem);
      } else if (e.key === "ArrowRight") {
        setRotationY((prev) => prev - anglePerItem);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [total]);

  if (total === 0) {
    return (
      <div className="text-center py-32 text-navy/40 font-body">
        Aucun projet dans cette catégorie.
      </div>
    );
  }

  return (
    <div 
      className="relative w-full h-[550px] md:h-[650px] overflow-hidden flex items-center justify-center perspective-container select-none"
    >
      {/* Navigation arrows */}
      {total > 1 && (
        <div className="absolute inset-x-0 md:inset-x-6 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20 px-4 md:px-0">
          <Magnetic>
            <button 
              onClick={() => handleNavigate("left")}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-navy text-white flex items-center justify-center border border-white/10 shadow-navy-soft pointer-events-auto hover:scale-105 active:scale-95 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] font-bold text-xl"
              aria-label="Projet précédent"
            >
              ←
            </button>
          </Magnetic>
          <Magnetic>
            <button 
              onClick={() => handleNavigate("right")}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-navy text-white flex items-center justify-center border border-white/10 shadow-navy-soft pointer-events-auto hover:scale-105 active:scale-95 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] font-bold text-xl"
              aria-label="Projet suivant"
            >
              →
            </button>
          </Magnetic>
        </div>
      )}

      <div 
        ref={containerRef}
        className="w-72 h-96 md:w-80 md:h-[420px] relative preserve-3d"
        style={{
          transform: `rotateY(${rotationY}deg)`,
          transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
      >
        {items.map((item, index) => {
          const angle = (index / total) * 360;
          const anglePerItem = total > 0 ? 360 / total : 0;
          const activeIndex = total > 0 ? (Math.round(-rotationY / anglePerItem) % total + total) % total : 0;
          const isActive = index === activeIndex;
          
          return (
            <div
              key={item.id}
              className="carousel-card-3d w-full h-full -ml-[50%] -mt-[50%]"
              style={{
                transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
              }}
            >
              <Link
                to="/contact"
                className={`card-inner-3d w-full h-full rounded-2xl overflow-hidden bg-navy relative shadow-2xl group border border-white/10 flex flex-col justify-between ${
                  isActive ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-20"
                }`}
                style={{ transition: "opacity 0.6s ease" }}
              >
                <div className="w-full h-3/5 bg-navy flex items-center justify-center p-4">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-contain pointer-events-none"
                  />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-end bg-gradient-to-t from-navy via-navy/95 to-transparent flex-grow">
                  <p className="text-cyan text-[10px] uppercase tracking-[0.3em] mb-2 font-body font-bold">{item.client}</p>
                  <h3 className="font-display font-black text-white leading-tight uppercase mb-2" style={{ fontSize: "clamp(20px, 2.5vw, 32px)" }}>
                    {item.title}
                  </h3>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-white/60 text-xs uppercase tracking-widest font-body">{item.type}</p>
                    <span className="text-white/40 text-[10px] font-mono tracking-wider">{item.year}</span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Work = () => {
  return (
    <div className="bg-white grain min-h-screen">
      {/* ── HERO ── */}
      <section className="px-6 md:px-12 pt-40 pb-16 border-b border-navy/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
              <h1
                className="font-display font-black leading-[0.85] tracking-tighter uppercase"
                style={{
                  fontSize: "clamp(80px, 17vw, 240px)",
                  color: "transparent",
                  WebkitTextStroke: "4px #17164D",
                }}
              >
                Work
              </h1>
          </div>
          <div className="flex flex-col gap-4 items-start md:items-end">
            <FadeUp delay={0.3}>
              <p className="text-navy font-semibold text-lg max-w-sm leading-relaxed font-body">
                {WORK_ITEMS.length} projets — films d'animation, séries, publicités, documentaires et formats courts.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── CONTENT (CAROUSEL ONLY) ── */}
      <section className="px-6 md:px-12 py-10 md:py-14">
        <Carousel3D items={WORK_ITEMS} />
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
