import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { portfolioGallery } from "../data/PortfolioData";

export default function PortfolioGallery() {
  const containerRef = useRef(null);

  // Track scroll relative to containerRef
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const renderPortfolioSection = (title, items) => {
    return (
      <div className="mb-16 font-poppins">
        <motion.h3
          className="text-4xl sm:text-5xl font-extrabold text-center bg-gradient-to-r from-primary via-blue-500 to-blue-300 bg-clip-text text-transparent drop-shadow-lg pb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h3>

        <div className="w-24 h-1 bg-gradient-to-r from-primary via-blue-500 to-blue-400 mx-auto mb-10 rounded-full animate-pulse" />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {items.map((item) => {
            const z = useTransform(scrollYProgress, [0, 1], [-50, 50]);
            const scale = useTransform(
              scrollYProgress,
              [0, 0.5, 1],
              [0.95, 1, 0.95]
            );
            const opacity = useTransform(
              scrollYProgress,
              [0, 0.5, 1],
              [0.8, 1, 0.8]
            );

            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur shadow-xl hover:shadow-2xl border border-blue-200 transition-all duration-300"
              >
                <div className="p-5">
                  <motion.div
                    className="relative aspect-[4/3] overflow-hidden rounded-xl"
                    style={{ z, scale, opacity }}
                    whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    );
  };

  return (
    <section
      ref={containerRef}
      className="relative py-20 px-4 sm:px-6 lg:px-[95px] min-h-screen bg-white font-poppins"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-200 via-blue-100 to-blue-50 opacity-30 blur-2xl -z-10" />

      {/* Section Title */}
      <div className="relative z-20 mb-28 px-4">
        <div className="relative w-full text-center p-10 sm:p-16 rounded-3xl bg-white/60 border border-white/20 shadow-xl backdrop-blur-md overflow-hidden">
          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-200 via-blue-100 to-blue-200 opacity-40 blur-2xl -z-10" />

          <motion.h2
            className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary via-blue-500 to-blue-400 bg-clip-text text-transparent drop-shadow mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our <span className="text-transparent">Portfolio</span>
          </motion.h2>

          <motion.p
            className="text-gray-600 max-w-2xl mx-auto text-lg mb-6 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Dive into a collection of our finest work — from immersive game
            designs to bold brand identities and high-end 3D visuals. Where
            vision meets craftsmanship.
          </motion.p>
        </div>
      </div>

      {/* Portfolio Sections */}
      {renderPortfolioSection("2D/3D Portfolio", portfolioGallery.design)}
      {renderPortfolioSection("Branding Portfolio", portfolioGallery.branding)}
      {renderPortfolioSection("Gaming Design", portfolioGallery.gaming)}
      {renderPortfolioSection(
        "Digital Solutions Portfolio",
        portfolioGallery.software
      )}
    </section>
  );
}
