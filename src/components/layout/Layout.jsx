import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";
import MobileActionBar from "./MobileActionBar";
import { pageTransition } from "../../lib/motion";

export default function Layout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <TopBar />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          className="flex-1 pb-20 md:pb-0"
          initial={pageTransition.initial}
          animate={pageTransition.animate}
          exit={pageTransition.exit}
          transition={pageTransition.transition}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <MobileActionBar />
      <ScrollRestoration />
    </div>
  );
}
