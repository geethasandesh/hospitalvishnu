import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import DepartmentCard from "../ui/DepartmentCard";
import { departments } from "../../data/departments";
import { StaggerContainer, StaggerItem } from "../motion/Stagger";
import FadeIn from "../motion/FadeIn";

export default function DepartmentsPreview() {
  const featured = departments.slice(0, 4);

  return (
    <section className="section-y">
      <div className="container-site">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Our Specialities"
              title="Departments under one roof"
              description="From routine check-ups to advanced surgical care — our multi-disciplinary team works together for better outcomes."
            />
          </div>
          <FadeIn delay={0.15}>
            <motion.div whileHover={{ x: 4 }}>
              <Link
                to="/departments"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-hospital-600 hover:text-hospital-700"
              >
                View all departments
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </FadeIn>
        </div>

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {featured.map((dept) => (
            <StaggerItem key={dept.id}>
              <DepartmentCard department={dept} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
