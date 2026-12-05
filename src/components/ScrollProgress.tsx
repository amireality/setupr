import { motion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary/85 origin-left z-[100] pointer-events-none"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ScrollProgress;
