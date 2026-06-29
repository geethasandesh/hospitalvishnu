import { Phone, Clock, Ambulance } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "../../data/siteConfig";
import { fadeUp } from "../../lib/motion";

export default function TopBar() {
  return (
    <motion.div
      className="hidden border-b border-hospital-100 bg-hospital-50 lg:block"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="container-site flex items-center justify-between py-2 text-sm">
        <div className="flex items-center gap-6 text-slate-600">
          <motion.span
            className="flex items-center gap-1.5"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.1)}
          >
            <Phone className="h-3.5 w-3.5 text-hospital-600" />
            {siteConfig.contact.phone}
          </motion.span>
          <motion.span
            className="flex items-center gap-1.5"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.15)}
          >
            <Clock className="h-3.5 w-3.5 text-hospital-600" />
            OPD: {siteConfig.hours.opd}
          </motion.span>
        </div>
        <motion.div
          className="flex items-center gap-1.5 font-medium text-hospital-700"
          initial={fadeUp.hidden}
          animate={fadeUp.visible(0.2)}
        >
          <motion.span
            animate={{ x: [0, 2, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <Ambulance className="h-4 w-4" />
          </motion.span>
          Emergency: {siteConfig.contact.emergency} — Available 24/7
        </motion.div>
      </div>
    </motion.div>
  );
}
