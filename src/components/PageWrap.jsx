import { motion } from "framer-motion";

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
  },
};



const PageWrap = ({ children }) => {
  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="min-h-screen bg-charcoal"
    >
      {children}
    </motion.main>
  );
};

export default PageWrap;
