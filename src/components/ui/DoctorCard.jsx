import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { hoverLift } from "../../lib/motion";

export default function DoctorCard({ doctor }) {
  return (
    <motion.article
      className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
      initial="rest"
      whileHover="hover"
      variants={hoverLift}
    >
      <div className="aspect-[4/3] overflow-hidden bg-hospital-50">
        <motion.img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover object-top"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.svg";
          }}
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-hospital-600">
          {doctor.department}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">{doctor.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{doctor.qualification}</p>
        <p className="mt-3 text-sm text-slate-600">
          <span className="font-medium text-slate-700">Experience:</span>{" "}
          {doctor.experience}
        </p>
        <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hospital-500" />
          {doctor.timings}
        </p>
      </div>
    </motion.article>
  );
}
