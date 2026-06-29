import PageHero from "../components/ui/PageHero";
import DoctorCard from "../components/ui/DoctorCard";
import Button from "../components/ui/Button";
import { doctors } from "../data/doctors";
import { StaggerContainer, StaggerItem } from "../components/motion/Stagger";
import FadeIn from "../components/motion/FadeIn";

export default function Doctors() {
  return (
    <>
      <PageHero
        title="Our Doctors"
        subtitle="Consultant physicians and surgeons with years of hands-on experience. OPD timings may vary on holidays — please call ahead to confirm."
        breadcrumb="Home / Doctors"
      />

      <section className="container-site py-10 sm:py-14 md:py-16">
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <StaggerItem key={doctor.id}>
              <DoctorCard doctor={doctor} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.15}>
          <div className="mt-10 rounded-xl border border-slate-100 bg-slate-50 p-6 text-center sm:mt-12 sm:rounded-2xl sm:p-8">
            <h3 className="text-lg font-semibold text-slate-900">
              Want to consult a specific doctor?
            </h3>
            <p className="mt-2 text-slate-600">
              Book an appointment online or call our reception desk for same-day
              availability.
            </p>
            <div className="mt-6">
              <Button to="/appointments">Book Appointment</Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
