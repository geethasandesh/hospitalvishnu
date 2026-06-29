import { Phone, Clock, Ambulance } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "../../data/siteConfig";

export default function TopBar() {
  const emergencyTel = siteConfig.contact.emergency.replace(/\s/g, "");
  const phoneTel = siteConfig.contact.phone.replace(/\s/g, "");

  return (
    <>
      {/* Mobile: compact emergency strip */}
      <motion.div
        className="border-b border-hospital-200 bg-hospital-600 text-white md:hidden"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="container-site flex items-center justify-between gap-2 py-2.5">
          <a
            href={`tel:${emergencyTel}`}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-sm font-semibold"
          >
            <Ambulance className="h-4 w-4 shrink-0" />
            <span className="truncate">Emergency: {siteConfig.contact.emergency}</span>
          </a>
          <a
            href={`tel:${phoneTel}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/15"
            aria-label="Call reception"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </motion.div>

      {/* Tablet: two-row info bar */}
      <motion.div
        className="hidden border-b border-hospital-100 bg-hospital-50 md:block lg:hidden"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="container-site flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2.5 text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-slate-600">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 shrink-0 text-hospital-600" />
              {siteConfig.contact.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-hospital-600" />
              OPD: {siteConfig.hours.opd}
            </span>
          </div>
          <a
            href={`tel:${emergencyTel}`}
            className="flex items-center gap-1.5 font-medium text-hospital-700"
          >
            <Ambulance className="h-4 w-4 shrink-0" />
            Emergency 24/7
          </a>
        </div>
      </motion.div>

      {/* Desktop: full top bar */}
      <motion.div
        className="hidden border-b border-hospital-100 bg-hospital-50 lg:block"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="container-site flex items-center justify-between py-2 text-sm">
          <div className="flex items-center gap-6 text-slate-600">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-hospital-600" />
              {siteConfig.contact.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-hospital-600" />
              OPD: {siteConfig.hours.opd}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-hospital-700">
            <motion.span
              animate={{ x: [0, 2, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <Ambulance className="h-4 w-4" />
            </motion.span>
            Emergency: {siteConfig.contact.emergency} — Available 24/7
          </div>
        </div>
      </motion.div>
    </>
  );
}
