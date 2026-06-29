import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import { siteConfig } from "../data/siteConfig";
import FadeIn from "../components/motion/FadeIn";
import { StaggerContainer, StaggerItem } from "../components/motion/Stagger";

const milestones = [
  { year: "1999", event: "Hospital established with 20 beds and general OPD." },
  { year: "2008", event: "Added cardiology unit and digital diagnostics lab." },
  { year: "2015", event: "Expanded to 100 beds with modular operation theatres." },
  { year: "2022", event: "Introduced 24/7 trauma care and ambulance network." },
];

const values = [
  "Treat every patient with dignity, regardless of background.",
  "Explain diagnoses and treatment options in plain language.",
  "Maintain clean, safe wards and transparent billing.",
  "Support families through difficult moments with patience.",
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Vishnu Multi Speciality Hospital"
        subtitle="More than two decades of serving patients across Vijayawada and nearby districts with dependable, compassionate care."
        breadcrumb="Home / About"
      />

      <section className="container-site py-10 sm:py-14 md:py-16">
        <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-2 xl:gap-12">
          <FadeIn direction="left">
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="Rooted in the community"
                description="What began as a small clinic has become a full multi-speciality hospital — without losing the personal touch that patients remember."
              />
              <p className="leading-relaxed text-slate-600">
                Vishnu Hospital was started by Dr. K. Venkata Reddy and a group of
                local physicians who saw a need for accessible specialist care in
                the region. Today, our team includes consultants across medicine,
                surgery, pediatrics, and diagnostics, supported by trained nurses
                and paramedical staff.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                We believe a good hospital should feel calm, not overwhelming.
                That is why we keep corridors clear, signage simple, and front-desk
                staff ready to guide visitors at every step.
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
              <img
                src={siteConfig.images.team}
                alt="Medical team at Vishnu Hospital"
                className="aspect-[4/3] w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/images/aboutimg.jpg";
                }}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-slate-50 py-10 sm:py-14">
        <div className="container-site">
          <SectionHeading eyebrow="Timeline" title="How we grew" align="center" />
          <StaggerContainer className="mx-auto max-w-2xl space-y-6">
            {milestones.map((item) => (
              <StaggerItem key={item.year}>
                <div className="flex gap-5 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                  <span className="shrink-0 font-serif text-xl font-bold text-hospital-600">
                    {item.year}
                  </span>
                  <p className="text-slate-600">{item.event}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="container-site py-10 sm:py-14">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-2 xl:gap-12">
          <FadeIn direction="left">
            <div>
              <SectionHeading eyebrow="Mission" title="Care that puts people first" />
              <p className="leading-relaxed text-slate-600">
                To deliver safe, effective, and affordable healthcare through skilled
                professionals, modern technology, and a culture of empathy.
              </p>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={0.1}>
            <div>
              <SectionHeading eyebrow="Values" title="What we stand by" />
              <StaggerContainer as="ul" className="space-y-3" stagger={0.08}>
                {values.map((value) => (
                  <StaggerItem as="li" key={value}>
                    <span className="flex gap-3 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hospital-500" />
                      {value}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
