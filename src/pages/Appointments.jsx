import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import { departments } from "../data/departments";
import { doctors } from "../data/doctors";
import { siteConfig } from "../data/siteConfig";
import FadeIn from "../components/motion/FadeIn";
import { StaggerContainer, StaggerItem } from "../components/motion/Stagger";
import { scaleIn } from "../lib/motion";

export default function Appointments() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
    doctor: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Book an Appointment"
        subtitle="Fill in your details and our team will call you back to confirm your slot. For urgent cases, please use the emergency number instead."
        breadcrumb="Home / Appointments"
      />

      <section className="container-site py-10 sm:py-14 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10 xl:gap-12">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="rounded-xl border border-green-200 bg-green-50 p-6 text-center sm:rounded-2xl sm:p-10"
                initial={scaleIn.hidden}
                animate={scaleIn.visible(0)}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                >
                  <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
                </motion.div>
                <h2 className="mt-4 text-xl font-semibold text-slate-900">
                  Request received
                </h2>
                <p className="mt-2 text-slate-600">
                  Thank you, {form.name || "patient"}. Our reception team will
                  contact you at {form.phone || "your number"} shortly to confirm
                  your appointment.
                </p>
                <Button
                  className="mt-6"
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      phone: "",
                      email: "",
                      department: "",
                      doctor: "",
                      date: "",
                      message: "",
                    });
                  }}
                >
                  Submit Another Request
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6 md:p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" required delay={0.05}>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Phone Number" required delay={0.1}>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </Field>
                  <Field label="Email" delay={0.15}>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="you@email.com"
                    />
                  </Field>
                  <Field label="Preferred Date" delay={0.2}>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Department" delay={0.25}>
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select department</option>
                      {departments.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Doctor (optional)" delay={0.3}>
                    <select
                      name="doctor"
                      value={form.doctor}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Any available doctor</option>
                      {doctors.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Additional Notes" className="mt-5" delay={0.35}>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Briefly describe your concern or preferred time..."
                  />
                </Field>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Button type="submit" size="lg" fullWidth className="mt-6 sm:w-auto">
                    Submit Request
                  </Button>
                </motion.div>
              </motion.form>
            )}
          </AnimatePresence>

          <StaggerContainer className="space-y-6" stagger={0.12}>
            <StaggerItem>
              <InfoCard title="Reception Desk">
                <p className="text-sm text-slate-600">
                  Call directly for same-day slots or walk-in availability.
                </p>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="mt-2 block text-lg font-semibold text-hospital-700"
                >
                  {siteConfig.contact.phone}
                </a>
              </InfoCard>
            </StaggerItem>

            <StaggerItem>
              <InfoCard title="OPD Timings">
                <p className="text-sm text-slate-600">{siteConfig.hours.opd}</p>
                <p className="mt-2 text-sm text-slate-500">
                  Sunday OPD limited to emergency and selected specialities.
                </p>
              </InfoCard>
            </StaggerItem>

            <StaggerItem>
              <InfoCard title="What to Bring">
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Previous medical records or prescriptions</li>
                  <li>• Health insurance card (if applicable)</li>
                  <li>• Valid ID proof</li>
                  <li>• List of current medications</li>
                </ul>
              </InfoCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}

const inputClass =
  "min-h-11 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-800 outline-none transition-colors focus:border-hospital-400 focus:ring-2 focus:ring-hospital-100 sm:text-sm";

function Field({ label, required, className = "", delay = 0, children }) {
  return (
    <motion.label
      className={`block ${className}`}
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35 }}
    >
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
    </motion.label>
  );
}

function InfoCard({ title, children }) {
  return (
    <motion.div
      className="rounded-xl border border-slate-100 bg-slate-50 p-5 sm:rounded-2xl sm:p-6"
      whileHover={{ y: -3, boxShadow: "0 8px 20px -6px rgba(37,99,235,0.12)" }}
      transition={{ duration: 0.25 }}
    >
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <div className="mt-3">{children}</div>
    </motion.div>
  );
}
