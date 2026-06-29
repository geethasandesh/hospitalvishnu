import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, siteConfig } from "../../data/siteConfig";
import Button from "../ui/Button";
import { fadeUp } from "../../lib/motion";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors xl:text-[15px] ${
    isActive
      ? "text-hospital-700"
      : "text-slate-600 hover:text-hospital-600"
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const emergencyTel = siteConfig.contact.emergency.replace(/\s/g, "");

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-sm"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container-site flex h-16 items-center justify-between gap-3 sm:h-[72px]">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="min-w-0">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2 sm:gap-3"
            onClick={() => setOpen(false)}
          >
            <img
              src={siteConfig.logo}
              alt={siteConfig.logoAlt}
              className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-serif text-base font-bold tracking-tight text-hospital-800 sm:text-lg">
                Vishnu
              </p>
              <p className="hidden truncate text-xs font-medium uppercase tracking-wider text-slate-500 min-[380px]:block">
                Multi Speciality Hospital
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Desktop nav — xl and up for comfortable spacing */}
        <nav className="hidden items-center gap-5 xl:flex 2xl:gap-8">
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

        {/* Tablet: compact actions */}
        <div className="hidden items-center gap-2 md:flex xl:hidden">
          <motion.a
            href={`tel:${emergencyTel}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-hospital-700 hover:bg-hospital-50"
            aria-label="Emergency call"
            whileTap={{ scale: 0.95 }}
          >
            <Phone className="h-5 w-5" />
          </motion.a>
          <Button to="/appointments" size="sm">
            Book
          </Button>
        </div>

        {/* Large desktop actions */}
        <div className="hidden items-center gap-3 xl:flex">
          <motion.a
            href={`tel:${emergencyTel}`}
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

        {/* Mobile + tablet menu toggle */}
        <motion.button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-50 xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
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

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container-site flex flex-col gap-1 py-4">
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
                      `block min-h-11 rounded-lg px-3 py-2.5 text-base font-medium ${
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
            <div className="container-site border-t border-slate-100 pb-4 pt-4">
              <Button to="/appointments" fullWidth onClick={() => setOpen(false)}>
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tablet dropdown menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="hidden overflow-hidden border-t border-slate-100 bg-white md:block xl:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container-site grid grid-cols-2 gap-2 py-4 sm:grid-cols-3">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `block min-h-11 rounded-lg px-3 py-2.5 text-center text-sm font-medium ${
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
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
