import HeroSection, { QuickLinksStrip } from "../components/home/HeroSection";
import AboutPreview from "../components/home/AboutPreview";
import DepartmentsPreview from "../components/home/DepartmentsPreview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import EmergencyBanner from "../components/home/EmergencyBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <QuickLinksStrip />
      <AboutPreview />
      <DepartmentsPreview />
      <WhyChooseUs />
      <Testimonials />
      <EmergencyBanner />
    </>
  );
}
