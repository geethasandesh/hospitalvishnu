import { Link } from "react-router-dom";
import { Phone, Calendar } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";

export default function MobileActionBar() {
  const emergencyTel = siteConfig.contact.emergency.replace(/\s/g, "");

  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden">
      <div className="container-site grid grid-cols-2 gap-2 py-2">
        <a
          href={`tel:${emergencyTel}`}
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-hospital-600 px-3 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4 shrink-0" />
          Emergency
        </a>
        <Link
          to="/appointments"
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-hospital-200 bg-hospital-50 px-3 text-sm font-semibold text-hospital-700"
        >
          <Calendar className="h-4 w-4 shrink-0" />
          Book OPD
        </Link>
      </div>
    </div>
  );
}
