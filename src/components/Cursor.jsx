import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Cursor = () => {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 520, damping: 44 });
  const sy = useSpring(y, { stiffness: 520, damping: 44 });
  const [variant, setVariant] = useState("default");

  useEffect(() => {
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target.closest("a, button, [data-cursor], input, textarea, select, label");
      if (t?.dataset?.cursor === "view") setVariant("view");
      else if (t) setVariant("hover");
      else setVariant("default");
    };
    const onLeave = () => { x.set(-200); y.set(-200); };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  const sizes = { default: 12, hover: 44, view: 88 };
  const size = sizes[variant];

  return (
    <motion.div
      className="gg-cursor fixed top-0 left-0 z-[999] pointer-events-none flex items-center justify-center rounded-full"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size,
        height: size,
        opacity: variant === "default" ? 0 : 1, /* Invisible par défaut, s'affiche uniquement sur les boutons/liens */
        background:
          variant === "view"
            ? "linear-gradient(135deg, #00D9E8, #D900C8)"
            : "rgba(23,22,77,0.1)",
        border:
          variant === "hover" ? "1.5px solid #17164D" : "none",
        mixBlendMode: "normal",
      }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
    >
      {variant === "view" && (
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[10px] font-display font-bold tracking-widest uppercase text-white select-none"
        >
          Voir
        </motion.span>
      )}
    </motion.div>
  );
};

export default Cursor;
