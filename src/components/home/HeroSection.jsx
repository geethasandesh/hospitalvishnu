import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import { siteConfig, stats } from "../../data/siteConfig";
import { fadeUp, slideLeft, slideRight } from "../../lib/motion";
import { StaggerContainer, StaggerItem } from "../motion/Stagger";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-hospital-100)_0%,_transparent_50%)]" />

      <div className="container-site relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <motion.div
          initial={slideLeft.hidden}
          animate={slideLeft.visible(0.1)}
        >
          <motion.p
            className="mb-4 inline-flex items-center rounded-full border border-hospital-200 bg-hospital-50 px-4 py-1.5 text-sm font-medium text-hospital-700"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.2)}
          >
            Serving the community since 1999
          </motion.p>
          <motion.h1
            className="font-serif text-4xl font-bold leading-[1.15] tracking-tight text-slate-900 md:text-5xl lg:text-[3.25rem]"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.28)}
          >
            Your health, handled with care and precision
          </motion.h1>
          <motion.p
            className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.36)}
          >
            {siteConfig.name} brings together experienced doctors, modern
            diagnostics, and round-the-clock emergency support — so you and your
            family can focus on recovery.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.44)}
          >
            <Button to="/appointments" size="lg">
              Book an Appointment
            </Button>
            <Button to="/departments" variant="secondary" size="lg">
              View Departments
            </Button>
          </motion.div>

          <motion.a
            href={`tel:${siteConfig.contact.emergency.replace(/\s/g, "")}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-hospital-700 hover:text-hospital-800"
            initial={fadeUp.hidden}
            animate={fadeUp.visible(0.52)}
            whileHover={{ x: 4 }}
          >
            <Phone className="h-4 w-4" />
            Emergency line: {siteConfig.contact.emergency}
          </motion.a>
        </motion.div>

        <motion.div
          className="relative"
          initial={slideRight.hidden}
          animate={slideRight.visible(0.15)}
        >
          <motion.div
            className="overflow-hidden rounded-2xl border border-slate-100 shadow-xl shadow-hospital-900/5"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.35 }}
          >
            <img
              src={siteConfig.images.hero}
              alt="Vishnu Multi Speciality Hospital building"
              className="aspect-[4/3] w-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "/images/placeholder.svg";
              }}
            />
          </motion.div>

          <motion.div
            className="absolute -bottom-5 -left-5 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-lg md:block"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-2xl font-bold text-hospital-700">24/7</p>
            <p className="text-sm text-slate-600">Emergency & Ambulance</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-y border-hospital-100 bg-hospital-600">
        <StaggerContainer className="container-site grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <motion.p
                className="text-2xl font-bold text-white md:text-3xl"
                whileInView={{ scale: [1, 1.08, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {stat.value}
              </motion.p>
              <p className="mt-1 text-sm text-blue-100">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function QuickLinksStrip() {
  const links = [
    {
      title: "Find a Doctor",
      text: "Browse our specialist consultants and OPD timings.",
      to: "/doctors",
    },
    {
      title: "Departments",
      text: "Cardiology, orthopedics, pediatrics, and more.",
      to: "/departments",
    },
    {
      title: "Visit Us",
      text: "Directions, parking info, and contact numbers.",
      to: "/contact",
    },
  ];

  return (
    <section className="container-site -mt-6 relative z-10 mb-16">
      <StaggerContainer className="grid gap-4 md:grid-cols-3">
        {links.map((item) => (
          <StaggerItem key={item.to}>
            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
              <Link
                to={item.to}
                className="group flex items-start justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-colors hover:border-hospital-200 hover:shadow-md"
              >
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                </div>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-hospital-500 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
