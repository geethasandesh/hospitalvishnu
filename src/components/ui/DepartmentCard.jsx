import { motion } from "framer-motion";
import {
  Stethoscope,
  HeartPulse,
  Bone,
  Baby,
  HeartHandshake,
  Scissors,
  Microscope,
  Siren,
} from "lucide-react";
import { hoverLift } from "../../lib/motion";

const iconMap = {
  Stethoscope,
  HeartPulse,
  Bone,
  Baby,
  HeartHandshake,
  Scissors,
  Microscope,
  Siren,
};

export default function DepartmentCard({ department }) {
  const Icon = iconMap[department.icon] || Stethoscope;

  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm sm:rounded-2xl"
      initial="rest"
      whileHover="hover"
      variants={hoverLift}
    >
      <div className="relative h-36 overflow-hidden bg-hospital-50 sm:h-40 md:h-44">
        <motion.img
          src={department.image}
          alt={department.name}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.45 }}
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hospital-900/40 to-transparent" />
        <motion.div
          className="absolute bottom-2 left-2 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-hospital-600 shadow-sm sm:bottom-3 sm:left-3 sm:h-10 sm:w-10 sm:rounded-xl"
          whileHover={{ rotate: 8, scale: 1.08 }}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </motion.div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{department.name}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 sm:mt-2">
          {department.description}
        </p>
      </div>
    </motion.article>
  );
}
