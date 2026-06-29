import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, staggerItem, viewOnce } from "../../lib/motion";

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.1,
  as = "div",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewOnce);
  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
      }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className = "", as = "div" }) {
  const Component = motion[as] || motion.div;

  return (
    <Component className={className} variants={staggerItem}>
      {children}
    </Component>
  );
}

export { staggerContainer, staggerItem };
