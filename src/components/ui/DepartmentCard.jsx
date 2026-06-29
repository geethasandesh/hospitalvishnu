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
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
      initial="rest"
      whileHover="hover"
      variants={hoverLift}
    >
      <div className="relative h-44 overflow-hidden bg-hospital-50">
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
          className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-hospital-600 shadow-sm"
          whileHover={{ rotate: 8, scale: 1.08 }}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900">{department.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {department.description}
        </p>
      </div>
    </motion.article>
  );
}
