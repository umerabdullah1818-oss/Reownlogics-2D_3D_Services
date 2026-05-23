import React, { useState } from "react";
import { motion } from "framer-motion";

const workSteps = [
  {
    id: "01",
    title: "Kick-Off & Discovery",
    description:
      "Our process begins with understanding your business goals and needs, outlining a clear project plan. At this stage, we provide you with an approximate estimate.",
  },
  {
    id: "02",
    title: "References & Mood Board",
    description:
      "We collect references based on your preferences and create a mood board with several style directions to define the visual approach for your project.",
  },
  {
    id: "03",
    title: "Ideas Generation",
    description:
      "Our team analyzes your requirements and preferences, brainstorming to find the best creative solutions tailored to your business objectives.",
  },
  {
    id: "04",
    title: "Concept & Visuals",
    description:
      "We prepare multiple concepts for your approval. Once selected, we develop all visual elements including characters, backgrounds, and objects.",
  },
  {
    id: "05",
    title: "Framing & Render",
    description:
      "We arrange visual elements to tell your story effectively, emphasizing key actions before rendering the final frames from the animated scene.",
  },
  {
    id: "06",
    title: "Assets & Support",
    description:
      "We deliver all source files and maintain ongoing cooperation to provide support for any additional elements or modifications needed.",
  },
];

const WorkProcess = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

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
    <div className="mx-auto px-4 sm:px-6 bg-gray-100 lg:px-[95px] pb-[100px] pt-[100px]">
      {/* Heading */}
      <div className="z-10 max-w-4xl mx-auto flex flex-col items-center justify-center text-center mb-12">
        <motion.h1
          className="text-3xl md:text-5xl font-bold leading-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Work <span className="text-primary">Process</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-gray-500"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          We craft bespoke 2D & 3D animations that marry artistic excellence
          with strategic purpose. Our proven methodology ensures every movement,
          transition, and visual element is meticulously tailored to your brand
          objectives - creating animations that don't just capture attention,
          but drive meaningful results.
        </motion.p>
      </div>

      {/* Grid for Desktop */}
      <div className="hidden lg:grid grid-cols-3 gap-6 transition-all duration-700">
        {workSteps.map((step, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={index}
              onClick={() => handleToggle(index)}
              className={`relative group rounded-xl shadow-md cursor-pointer overflow-hidden flex flex-col items-center text-center px-4 py-6 h-[270px] transition-all duration-300 ${
                isActive ? "bg-primary" : "bg-white hover:bg-lightPrimary"
              }`}
              style={{ perspective: 1000 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <motion.div
                className="flex flex-col items-center"
                animate={{ y: isActive ? 10 : 65 }}
                transition={{ duration: 0.4 }}
              >
                <h1
                  className={`text-xl font-bold ${
                    isActive ? "text-white" : "text-primary"
                  }`}
                >
                  {step.id}
                </h1>
                <h2
                  className={`text-xl font-semibold mt-2 mb-2 ${
                    isActive ? "text-white" : "text-black"
                  }`}
                >
                  {step.title}
                </h2>

                {!isActive && (
                  <motion.button
                    className="mt-2 px-4 py-1 text-sm bg-primary text-white rounded-full shadow hover:bg-darkPrimary transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle(index);
                    }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.6,
                      ease: "easeInOut",
                    }}
                  >
                    View More
                  </motion.button>
                )}
              </motion.div>

              <motion.p
                className={`text-sm absolute bottom-4 left-4 right-4 ${
                  isActive ? "text-white" : "text-gray-700"
                }`}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  y: isActive ? -50 : 10,
                  maxHeight: isActive ? 300 : 0,
                }}
                transition={{ duration: 0.6 }}
              >
                {step.description}
              </motion.p>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile & Tablet Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
        {workSteps.map((step, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={index}
              onClick={() => handleToggle(index)}
              className={`group rounded-xl p-4 shadow-md transition-all duration-500 ${
                isActive ? "bg-primary" : "bg-white hover:bg-lightPrimary"
              }`}
            >
              <h1
                className={`text-2xl font-bold ${
                  isActive ? "text-white" : "text-primary"
                }`}
              >
                {step.id}
              </h1>
              <h2
                className={`text-xl font-semibold mt-2 mb-2 ${
                  isActive ? "text-white" : "text-black"
                }`}
              >
                {step.title}
              </h2>

              {!isActive && (
                <motion.button
                  className="mt-2 px-4 py-1 text-sm bg-primary text-white rounded-full shadow hover:bg-darkPrimary transition"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggle(index);
                  }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.6,
                    ease: "easeInOut",
                  }}
                >
                  View More
                </motion.button>
              )}

              <motion.p
                className={`text-sm mt-4 ${
                  isActive ? "text-white" : "text-gray-700"
                }`}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  maxHeight: isActive ? 300 : 0,
                }}
                transition={{ duration: 0.6 }}
              >
                {step.description}
              </motion.p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkProcess;
