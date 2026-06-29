import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, viewOnce } from "../../lib/motion";

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  as = "div",
  direction = "up",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewOnce);
  const Component = motion[as] || motion.div;

  const offsets = {
    up: { y: 28, x: 0 },
    down: { y: -28, x: 0 },
    left: { x: -32, y: 0 },
    right: { x: 32, y: 0 },
    none: { x: 0, y: 0 },
  };

  const offset = offsets[direction] || offsets.up;

  return (
    <Component
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0, transition: fadeUp.visible(delay).transition }
          : { opacity: 0, ...offset }
      }
    >
      {children}
    </Component>
  );
}
