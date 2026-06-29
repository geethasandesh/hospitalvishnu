import { Ambulance } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import { siteConfig } from "../../data/siteConfig";
import FadeIn from "../motion/FadeIn";

export default function EmergencyBanner() {
  return (
    <section className="container-site py-16 md:py-20">
      <FadeIn>
        <motion.div
          className="overflow-hidden rounded-2xl bg-gradient-to-r from-hospital-700 to-hospital-600"
          whileHover={{ scale: 1.005 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid items-center gap-6 p-8 md:grid-cols-[1fr_auto] md:p-10">
            <div className="flex gap-4">
              <motion.div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                <Ambulance className="h-7 w-7 text-white" />
              </motion.div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-white md:text-3xl">
                  Need urgent medical help?
                </h2>
                <p className="mt-2 max-w-xl text-blue-100">
                  Our emergency department and ambulance service are available
                  round the clock. Call immediately — do not wait.
                </p>
                <p className="mt-3 text-lg font-bold text-white">
                  {siteConfig.contact.emergency}
                </p>
              </div>
            </div>
            <Button
              href={`tel:${siteConfig.contact.emergency.replace(/\s/g, "")}`}
              variant="secondary"
              size="lg"
              className="shrink-0 border-white bg-white text-hospital-700 hover:bg-blue-50"
            >
              Call Emergency
            </Button>
          </div>
        </motion.div>
      </FadeIn>
    </section>
  );
}
