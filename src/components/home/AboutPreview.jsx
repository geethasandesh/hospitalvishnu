import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { siteConfig } from "../../data/siteConfig";
import FadeIn from "../motion/FadeIn";

export default function AboutPreview() {
  return (
    <section className="section-y">
      <div className="container-site grid items-center gap-8 sm:gap-10 lg:grid-cols-2 xl:gap-12">
        <FadeIn direction="left">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl">
            <img
              src={siteConfig.images.about}
              alt="Hospital building exterior"
              className="aspect-[4/3] w-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "/images/placeholder.svg";
              }}
            />
          </div>
        </FadeIn>

        <FadeIn direction="right" delay={0.1}>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-hospital-600 sm:text-sm">
              About the Hospital
            </p>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              A hospital built on trust and steady care
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              Founded with a simple goal — quality healthcare that families in
              Vijayawada could access without travelling far — Vishnu Multi
              Speciality Hospital has grown into a full-service facility with
              dedicated wards, modern diagnostics, and a team that knows patients
              by name.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              We continue to invest in equipment, training, and patient comfort
              because good medicine starts with listening.
            </p>
            <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap">
              <Button to="/about" fullWidth className="sm:w-auto">
                Learn More
              </Button>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center px-4 py-2.5 text-sm font-semibold text-hospital-600 hover:text-hospital-700 sm:justify-start"
              >
                Get Directions →
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
