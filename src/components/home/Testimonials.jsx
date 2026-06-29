import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { testimonials } from "../../data/content";
import { StaggerContainer, StaggerItem } from "../motion/Stagger";

export default function Testimonials() {
  return (
    <section className="section-y border-y border-hospital-100 bg-hospital-700">
      <div className="container-site">
        <SectionHeading
          eyebrow="Patient Stories"
          title="What families say about us"
          description="Real feedback from patients who have trusted Vishnu Hospital with their care."
          align="center"
          light
        />

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <StaggerItem key={item.id}>
              <motion.blockquote
                className="h-full rounded-xl bg-white/10 p-5 backdrop-blur-sm sm:rounded-2xl sm:p-6"
                whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.14)" }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-sm leading-relaxed text-blue-50">
                  &ldquo;{item.text}&rdquo;
                </p>
                <footer className="mt-4 border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-blue-200">{item.location}</p>
                </footer>
              </motion.blockquote>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
