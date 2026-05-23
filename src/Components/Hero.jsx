import { motion } from "framer-motion";
import heroImg from "../../assets/hero3.png";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-center justify-between bg-gradient-to-b from-white to-lighterPrimary text-black px-4  sm:px-6 lg:px-16 xl:px-[95px] py-24 md:py-24 lg:py-[100px] overflow-hidden">
      {/* Text Section */}
      <div className="z-10 w-full lg:w-1/2 xl:w-[55%] flex flex-col items-start">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight sm:leading-tight md:leading-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          2d & 3d
          <span className="text-primary"> Animation</span>{" "}
        </motion.h1>

        <motion.h2
          className="mt-4 sm:mt-6 text-2xl sm:text-3xl md:text-4xl font-light"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          We are <span className="font-bold text-primary">worthy</span> of your
          attention
        </motion.h2>

        <motion.p
          className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          We craft immersive 2D & 3D animations that transform ideas into
          captivating visual stories. Our studio specializes in creating
          movement with purpose – animations designed to engage audiences,
          elevate brands, and deliver measurable impact across industries.
        </motion.p>

        <motion.div
          className="mt-8 sm:mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <a
            href="#contact"
            className="inline-block hover:bg-darkPrimary bg-primary text-white text-base sm:text-lg font-medium py-2 px-5 sm:py-3 sm:px-6 rounded-full transition hover:shadow-lg hover:-translate-y-1"
          >
            Let's Build Together
          </a>
        </motion.div>
      </div>

      {/* Image Section */}
      <div className="relative w-full lg:w-1/2 xl:w-[45%] mt-12 lg:mt-0 flex items-center justify-center">
        {/* Glowing Background Effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[80%] h-[80%] max-w-[500px] max-h-[500px] rounded-full bg-primary opacity-10 blur-3xl"></div>
        </div>

        {/* Rotating Border */}
        <motion.div
          className="absolute w-[90%] max-w-[500px] h-[90%] max-h-[500px] rounded-full border-4 border-dashed border-lightPrimary"
          animate={{ rotate: 360 }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
        />

        {/* Inner Image with Floating Animation */}
        <motion.div
          className="relative w-[70%] max-w-[400px] aspect-square rounded-full overflow-hidden shadow-2xl "
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.img
            src={heroImg}
            alt="Hero"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{
              scale: [1.1, 1],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 8,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
          {/* Subtle Glow */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_5px_rgba(32,122,252,0.3)]"></div>
        </motion.div>

        {/* Floating Dots Decorations */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full bg-darkPrimary`}
            style={{
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 80 + 10}%`,
              opacity: Math.random() * 0.4 + 0.1,
            }}
            animate={{
              y: [0, Math.random() * 40 - 20, 0],
              x: [0, Math.random() * 40 - 20, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    </section>
  );
}
