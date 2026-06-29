import { Ambulance } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import { siteConfig } from "../../data/siteConfig";
import FadeIn from "../motion/FadeIn";

export default function EmergencyBanner() {
  return (
    <section className="section-y container-site">
      <FadeIn>
        <motion.div
          className="overflow-hidden rounded-xl bg-gradient-to-r from-hospital-700 to-hospital-600 sm:rounded-2xl"
          whileHover={{ scale: 1.005 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col gap-5 p-5 sm:gap-6 sm:p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="flex gap-3 sm:gap-4">
              <motion.div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:h-14 sm:w-14 sm:rounded-2xl"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                <Ambulance className="h-6 w-6 text-white sm:h-7 sm:w-7" />
              </motion.div>
              <div className="min-w-0">
                <h2 className="font-serif text-xl font-bold text-white sm:text-2xl md:text-3xl">
                  Need urgent medical help?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-blue-100 sm:text-base">
                  Our emergency department and ambulance service are available
                  round the clock. Call immediately — do not wait.
                </p>
                <p className="mt-2 break-all text-base font-bold text-white sm:mt-3 sm:text-lg">
                  {siteConfig.contact.emergency}
                </p>
              </div>
            </div>
            <Button
              href={`tel:${siteConfig.contact.emergency.replace(/\s/g, "")}`}
              variant="secondary"
              size="lg"
              fullWidth
              className="shrink-0 border-white bg-white text-hospital-700 hover:bg-blue-50 md:w-auto"
            >
              Call Emergency
            </Button>
          </div>
        </motion.div>
      </FadeIn>
    </section>
  );
}
