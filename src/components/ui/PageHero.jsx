import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";

export default function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <section className="overflow-hidden border-b border-hospital-100 bg-gradient-to-br from-hospital-50 via-white to-white">
      <div className="container-site py-12 md:py-16">
        {breadcrumb && (
          <motion.p
            className="mb-3 text-sm text-hospital-600"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0)}
          >
            {breadcrumb}
          </motion.p>
        )}
        <motion.h1
          className="font-serif text-3xl font-bold tracking-tight text-slate-900 md:text-5xl"
          initial={fadeUp.hidden}
          animate={fadeUp.visible(0.08)}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600"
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
