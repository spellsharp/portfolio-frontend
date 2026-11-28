import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HeroShader from "../home/HeroShader";

/**
 * Full-bleed header shared by every page: WebGL light, film grain, and a
 * scroll parallax in which the light sinks slowly while the content lifts and
 * fades out faster.
 */
const ShaderHero = ({ children, className = "", footer = null }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const lightY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className={`hero relative isolate flex flex-col overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: lightY }}
      >
        <HeroShader />
      </motion.div>
      <div aria-hidden="true" className="hero-grain" />

      <motion.div
        className="flex flex-1 flex-col"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        {children}
      </motion.div>
      {footer}
    </section>
  );
};

export default ShaderHero;
