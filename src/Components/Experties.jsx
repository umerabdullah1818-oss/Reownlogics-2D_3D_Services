import React, { useState } from "react";
import { motion } from "framer-motion";

const workSteps = [
  {
    id: "01",
    title: "Style Flexibility",
    description:
      "We don't limit ourselves to one style in animation and have expertise in creating elements for different projects across a broad range of industries and life spheres.",
  },
  {
    id: "02",
    title: "Mascots & Objects Creation",
    description:
      "We specialize in crafting animated mascots and objects through a dynamic process that brings characters and items to life with compelling motion and storytelling.",
  },
  {
    id: "03",
    title: "Thematic Scenes Creation",
    description:
      "Our team designs immersive animated environments that perfectly adhere to specific themes or concepts, creating cohesive visual narratives for your project.",
  },
  {
    id: "04",
    title: "Animated Interfaces",
    description:
      "We combine design principles with animation techniques to create interfaces that offer visually engaging, intuitive, and user-centric experiences.",
  },
];

const Experties = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const handleHoverStart = (index) => setHoveredIndex(index);
  const handleHoverEnd = () => setHoveredIndex(null);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 3;
    const centerY = rect.height / 3;
    const rotateX = ((y - centerY) / centerY) * -17;
    const rotateY = ((x - centerX) / centerX) * 17;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transition = "transform 0.5s ease";
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className="mx-auto px-4 sm:px-6  lg:px-[95px] pb-[100px] font-sans">
      {/* Heading */}
      <div className="z-10 max-w-4xl mx-auto flex flex-col items-center justify-center text-center mb-12">
        <motion.h1
          className="text-3xl md:text-5xl font-bold leading-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Our <span className="text-primary">Expertise</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-gray-500"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          From sleek 2D motion graphics to immersive 3D worlds, we specialize in
          transforming concepts into captivating animations.
        </motion.p>
      </div>

      {/* Desktop Grid */}
      <div className="hidden lg:grid grid-cols-4 gap-6 transition-all duration-700">
        {workSteps.map((step, index) => (
          <motion.div
            key={index}
            className="relative group rounded-xl shadow-md cursor-pointer overflow-hidden flex flex-col items-center justify-center px-4 py-6 h-[270px] transition-all duration-300 bg-white hover:bg-primary"
            style={{ perspective: 1000 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Default view */}
            <div className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-300 group-hover:opacity-0">
              <h1 className="text-2xl font-bold text-primary">{step.id}</h1>
              <h2 className="text-xl font-semibold mt-2 text-black">
                {step.title}
              </h2>
            </div>

            {/* Hover view */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h1 className="text-2xl font-bold text-white mb-2 text-center">
                {step.id}
              </h1>
              <h2 className="text-xl font-semibold text-white mb-4 text-center">
                {step.title}
              </h2>
              <p className="text-sm text-white text-center">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile & Tablet */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
        {workSteps.map((step, index) => {
          const isActive = activeIndex === index;
          const isHovered = hoveredIndex === index;

          return (
            <motion.div
              key={index}
              onClick={() => handleToggle(index)}
              onHoverStart={() => handleHoverStart(index)}
              onHoverEnd={handleHoverEnd}
              className="relative rounded-xl shadow-md cursor-pointer overflow-hidden flex flex-col items-center justify-center px-4 py-6 h-[270px]"
            >
              {/* Default */}
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center bg-white"
                animate={{
                  opacity: isActive || isHovered ? 0 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-2xl font-bold text-primary">{step.id}</h1>
                <h2 className="text-xl font-semibold mt-2 text-black">
                  {step.title}
                </h2>
              </motion.div>

              {/* Hover/Active */}
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-primary"
                animate={{
                  opacity: isActive || isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-2xl font-bold text-white mb-2">
                  {step.id}
                </h1>
                <h2 className="text-xl font-semibold text-white mb-4">
                  {step.title}
                </h2>
                <p className="text-sm text-white text-center">
                  {step.description}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Experties;
