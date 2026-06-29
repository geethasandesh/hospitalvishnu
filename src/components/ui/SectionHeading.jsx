import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, viewOnce } from "../../lib/motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewOnce);
  const alignClass =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  const animate = (delay) =>
    isInView ? fadeUp.visible(delay) : fadeUp.hidden;

  return (
    <div ref={ref} className={`mb-8 sm:mb-10 md:mb-12 ${alignClass}`}>
      {eyebrow && (
        <motion.p
          className={`mb-2 text-xs font-semibold uppercase tracking-widest sm:text-sm ${
            light ? "text-hospital-200" : "text-hospital-600"
          }`}
          initial={fadeUp.hidden}
          animate={animate(0)}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        className={`font-serif text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl ${
          light ? "text-white" : "text-slate-900"
        }`}
        initial={fadeUp.hidden}
        animate={animate(0.08)}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className={`mt-2 text-sm leading-relaxed sm:mt-3 sm:text-base md:text-lg ${
            light ? "text-blue-100" : "text-slate-600"
          }`}
          initial={fadeUp.hidden}
          animate={animate(0.16)}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
