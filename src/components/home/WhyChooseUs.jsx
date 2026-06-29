import { Shield, Building2, Wallet, Users } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { whyChooseUs } from "../../data/content";
import { StaggerContainer, StaggerItem } from "../motion/Stagger";

const icons = [Shield, Building2, Wallet, Users];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="container-site">
        <SectionHeading
          eyebrow="Why Vishnu Hospital"
          title="Healthcare you can rely on"
          description="We combine clinical expertise with a warm, respectful patient experience — the way a neighbourhood hospital should feel."
          align="center"
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[index];
            return (
              <StaggerItem key={item.title}>
                <motion.div
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                  whileHover={{ y: -6, boxShadow: "0 12px 24px -8px rgba(37,99,235,0.15)" }}
                  transition={{ duration: 0.25 }}
                >
                  <motion.div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-hospital-50 text-hospital-600"
                    whileHover={{ rotate: 8, scale: 1.1 }}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
