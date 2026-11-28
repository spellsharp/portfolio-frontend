import { motion, useReducedMotion } from "framer-motion";

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. Reduced-motion users get the content in place, without movement.
 */
const Reveal = ({ children, delay = 0, y = 28, as = "div", className = "" }) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.1, 1] }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
