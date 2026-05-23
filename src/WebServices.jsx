import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero2 from "./Components/Hero";
import WorkProcess from "./Components/WorkProcess";
import Booking from "./Components/Booking";
import ChooseUs from "./Components/ChooseUs";
import Portfolio from "./Components/Portfolio";
import Experties from "./Components/Experties";
import TechStack from "./Components/TechStack";
import FAQs from "./Components/FAQs";
import { motion } from "framer-motion";

const WebServices = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToContact) {
      const section = document.getElementById("contact");
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    }
  }, [location]);

  return (
    <div>
      <Hero2 />
      <WorkProcess />
      <Booking />
      <ChooseUs />
      <Portfolio />
      <TechStack />
      <Experties />
      <FAQs />
      <section id="contact" className="bg-gray-100 py-20">
        {/* Your contact form / content */}
        <div className="z-10 max-w-4xl mx-auto flex flex-col items-center justify-center text-center ">
          <motion.h1
            className="text-3xl md:text-5xl font-bold leading-none"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Contact <span className="text-primary">Us</span>
          </motion.h1>
        </div>{" "}
      </section>
    </div>
  );
};

export default WebServices;
