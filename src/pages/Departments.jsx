import PageHero from "../components/ui/PageHero";
import DepartmentCard from "../components/ui/DepartmentCard";
import { departments } from "../data/departments";
import { StaggerContainer, StaggerItem } from "../components/motion/Stagger";
import FadeIn from "../components/motion/FadeIn";

export default function Departments() {
  return (
    <>
      <PageHero
        title="Departments & Specialities"
        subtitle="Integrated care across medical, surgical, diagnostic, and emergency services — all within the same campus."
        breadcrumb="Home / Departments"
      />

      <section className="container-site py-10 sm:py-14 md:py-16">
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {departments.map((dept) => (
            <StaggerItem key={dept.id}>
              <DepartmentCard department={dept} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.2}>
          <p className="mt-10 rounded-xl border border-hospital-100 bg-hospital-50 p-5 text-sm text-slate-600">
            <strong className="text-slate-800">Note:</strong> Department images are
            placeholders. Replace files in{" "}
            <code className="rounded bg-white px-1.5 py-0.5 text-hospital-700">
              public/images/
            </code>{" "}
            with your actual photos when ready.
          </p>
        </FadeIn>
      </section>
    </>
  );
}
