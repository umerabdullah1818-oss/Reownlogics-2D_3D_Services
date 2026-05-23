import React from "react";
import { motion } from "framer-motion";
import { LuFigma } from "react-icons/lu";
import {
  SiAdobeaftereffects,
  SiBlender,
  SiAdobephotoshop,
  SiAdobexd,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

const TechStack = () => {
  const technologies = [
    {
      name: "Figma",
      icon: <LuFigma className="text-primary" size={48} />,
      bgColor: "bg-lighterPrimary",
      borderColor: "border-primary/20",
      delay: 0.1,
    },
    {
      name: "After Effects",
      icon: <SiAdobeaftereffects className="text-primary" size={48} />,
      bgColor: "bg-lighterPrimary",
      borderColor: "border-primary/20",
      delay: 0.2,
    },
    {
      name: "Blender",
      icon: <SiBlender className="text-primary" size={48} />,
      bgColor: "bg-lighterPrimary",
      borderColor: "border-primary/20",
      delay: 0.3,
    },
    {
      name: "Photoshop",
      icon: <SiAdobephotoshop className="text-primary" size={48} />,
      bgColor: "bg-lighterPrimary",
      borderColor: "border-primary/20",
      delay: 0.4,
    },
    {
      name: "Framer Motion",
      icon: <TbBrandFramerMotion className="text-primary" size={48} />,
      bgColor: "bg-lighterPrimary",
      borderColor: "border-primary/20",
      delay: 0.4,
    },
    {
      name: "Adobe XD",
      icon: <SiAdobexd className="text-primary" size={48} />,
      bgColor: "bg-lighterPrimary",
      borderColor: "border-primary/20",
      delay: 0.4,
    },
  ];

  return (
    <div className="mx-auto px-4 sm:px-6  lg:px-[95px] pb-[100px] ">
      {/* Heading */}
      <div className="z-10 max-w-4xl mx-auto flex flex-col items-center justify-center text-center mb-16">
        <motion.h1
          className="text-3xl md:text-5xl font-bold leading-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Technology <span className="text-primary">Stack</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-gray-500 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          A powerhouse suite for animation, prototyping, and production—blending
          industry-standard tools with cutting-edge motion design technology.
        </motion.p>
      </div>

      {/* Technology Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {technologies.map((tech) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: tech.delay,
            }}
            whileHover={{
              y: -10,
              scale: 1.05,
              boxShadow: "0 20px 25px -5px rgba(32, 122, 252, 0.2)",
            }}
            className={`flex flex-col items-center p-8 rounded-full cursor-pointer ${tech.bgColor} border ${tech.borderColor} relative overflow-hidden group`}
          >
            {/* Icon Container */}
            <motion.div
              className="p-4 rounded-full bg-white shadow-md mb-4"
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {tech.icon}
            </motion.div>

            {/* Tech name */}
            <motion.h3
              className="text-xl font-semibold mt-2 text-center text-gray-800"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: tech.delay + 0.2 }}
            >
              {tech.name}
            </motion.h3>

            {/* Hover underline effect */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-primary"
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
