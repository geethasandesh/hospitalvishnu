import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";

export default function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <section className="overflow-hidden border-b border-hospital-100 bg-gradient-to-br from-hospital-50 via-white to-white">
      <div className="container-site py-8 sm:py-12 md:py-14 lg:py-16">
        {breadcrumb && (
          <motion.p
            className="mb-2 text-xs text-hospital-600 sm:mb-3 sm:text-sm"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0)}
          >
            {breadcrumb}
          </motion.p>
        )}
        <motion.h1
          className="font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl lg:text-5xl"
          initial={fadeUp.hidden}
          animate={fadeUp.visible(0.08)}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:mt-4 sm:text-lg"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.16)}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
