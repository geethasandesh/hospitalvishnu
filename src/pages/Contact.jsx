import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import PageHero from "../components/ui/PageHero";
import { siteConfig } from "../data/siteConfig";
import { StaggerContainer, StaggerItem } from "../components/motion/Stagger";
import FadeIn from "../components/motion/FadeIn";

export default function Contact() {
  return (
    <>
      <PageHero
        title="Contact & Location"
        subtitle="Visit us, call the reception, or send an email. We are happy to help with directions, billing queries, and appointment scheduling."
        breadcrumb="Home / Contact"
      />

      <section className="container-site py-10 sm:py-14 md:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
          <StaggerContainer className="space-y-5" stagger={0.1}>
            <StaggerItem>
              <ContactItem
                icon={MapPin}
                title="Address"
                content={
                  <>
                    {siteConfig.contact.address.line1}
                    <br />
                    {siteConfig.contact.address.line2}
                  </>
                }
                link={siteConfig.contact.mapLink}
                linkText="Open in Google Maps"
              />
            </StaggerItem>
            <StaggerItem>
              <ContactItem
                icon={Phone}
                title="Phone"
                content={
                  <>
                    Reception: {siteConfig.contact.phone}
                    <br />
                    Emergency: {siteConfig.contact.emergency}
                  </>
                }
              />
            </StaggerItem>
            <StaggerItem>
              <ContactItem
                icon={Mail}
                title="Email"
                content={siteConfig.contact.email}
                link={`mailto:${siteConfig.contact.email}`}
                linkText="Send email"
              />
            </StaggerItem>
            <StaggerItem>
              <ContactItem
                icon={Clock}
                title="Hours"
                content={
                  <>
                    OPD: {siteConfig.hours.opd}
                    <br />
                    Emergency: {siteConfig.hours.emergency}
                    <br />
                    Pharmacy: {siteConfig.hours.pharmacy}
                  </>
                }
              />
            </StaggerItem>
          </StaggerContainer>

          <FadeIn direction="right" delay={0.15}>
            <motion.div
              className="overflow-hidden rounded-xl border border-slate-100 shadow-sm sm:rounded-2xl"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <iframe
                title="Hospital location map"
                src={siteConfig.contact.mapEmbed}
                className="aspect-[4/3] min-h-[260px] w-full border-0 sm:min-h-[320px] lg:aspect-auto lg:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <p className="mt-8 text-center text-sm text-slate-500">
            Update address, phone numbers, and map embed URL in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-hospital-700">
              src/data/siteConfig.js
            </code>
          </p>
        </FadeIn>
      </section>
    </>
  );
}

function ContactItem({ icon: Icon, title, content, link, linkText }) {
  return (
    <motion.div
      className="flex gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:gap-4 sm:rounded-2xl sm:p-5"
      whileHover={{ x: 4, boxShadow: "0 8px 20px -6px rgba(37,99,235,0.1)" }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-hospital-50 text-hospital-600"
        whileHover={{ rotate: 8, scale: 1.08 }}
      >
        <Icon className="h-5 w-5" />
      </motion.div>
      <div>
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{content}</p>
        {link && (
          <a
            href={link}
            target={link.startsWith("http") ? "_blank" : undefined}
            rel={link.startsWith("http") ? "noopener noreferrer" : undefined}
            className="mt-2 inline-block text-sm font-semibold text-hospital-600 hover:text-hospital-700"
          >
            {linkText} →
          </a>
        )}
      </div>
    </motion.div>
  );
}
