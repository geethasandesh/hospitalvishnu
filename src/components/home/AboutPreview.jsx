import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { siteConfig } from "../../data/siteConfig";
import FadeIn from "../motion/FadeIn";

export default function AboutPreview() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        <FadeIn direction="left">
          <div className="overflow-hidden rounded-2xl">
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
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hospital-600">
              About the Hospital
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              A hospital built on trust and steady care
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Founded with a simple goal — quality healthcare that families in
              Vijayawada could access without travelling far — Vishnu Multi
              Speciality Hospital has grown into a full-service facility with
              dedicated wards, modern diagnostics, and a team that knows patients
              by name.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We continue to invest in equipment, training, and patient comfort
              because good medicine starts with listening.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/about">Learn More</Button>
              <Link
                to="/contact"
                className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-hospital-600 hover:text-hospital-700"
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
