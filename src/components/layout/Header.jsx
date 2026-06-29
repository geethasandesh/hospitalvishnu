import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, siteConfig } from "../../data/siteConfig";
import Button from "../ui/Button";
import { fadeUp } from "../../lib/motion";

const linkClass = ({ isActive }) =>
  `text-[15px] font-medium transition-colors ${
    isActive
      ? "text-hospital-700"
      : "text-slate-600 hover:text-hospital-600"
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-sm"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container-site flex h-[72px] items-center justify-between">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <img
              src={siteConfig.logo}
              alt={siteConfig.logoAlt}
              className="h-11 w-11 object-contain"
            />
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold tracking-tight text-hospital-800">
                Vishnu
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Multi Speciality Hospital
              </p>
            </div>
          </Link>
        </motion.div>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.path}
              initial={fadeUp.hidden}
              animate={fadeUp.visible(i * 0.05)}
            >
              <NavLink to={link.path} className={linkClass} end={link.path === "/"}>
                {link.label}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <motion.a
            href={`tel:${siteConfig.contact.emergency.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-semibold text-hospital-700"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <Phone className="h-4 w-4" />
            Emergency
          </motion.a>
          <Button to="/appointments" size="sm">
            Book Appointment
          </Button>
        </div>

        <motion.button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          whileTap={{ scale: 0.92 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-6 w-6" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="h-6 w-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="overflow-hidden border-t border-slate-100 bg-white px-4 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="flex flex-col gap-1 py-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-base font-medium ${
                        isActive
                          ? "bg-hospital-50 text-hospital-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`
                    }
                    end={link.path === "/"}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="border-t border-slate-100 pb-4 pt-4">
              <Button to="/appointments" className="w-full" onClick={() => setOpen(false)}>
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
