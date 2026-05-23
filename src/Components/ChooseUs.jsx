import React from "react";
import { RiMedal2Line } from "react-icons/ri";
import { HiOutlineLightBulb } from "react-icons/hi";
import { GrPerformance } from "react-icons/gr";
import { MdSecurity } from "react-icons/md";
import demoVideo from "../../assets/Untitled design.mp4";

const features = [
  {
    icon: <RiMedal2Line size={28} />,
    title: "Expertise & Experience",
    description:
      "With a team of seasoned developers, designers, and strategists, we bring extensive experience across various industries.",
  },
  {
    icon: <HiOutlineLightBulb size={28} />,
    title: "Custom Solutions for Your Business",
    description:
      "We believe in personalized development, creating software and digital products that fit your business needs perfectly.",
  },
  {
    icon: <GrPerformance size={28} />,
    title: "Scalable & High-Performance Systems",
    description:
      "Our solutions are built to scale, meaning as your business grows, your technology grows with you.",
  },
  {
    icon: <MdSecurity size={28} />,
    title: "Security & Compliance",
    description:
      "Data protection is our priority. We implement advanced cybersecurity measures, encryption.",
  },
];

const ChooseUs = () => {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-24 pt-20">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold leading-none mb-4">
          Why Choose <span className="text-primary">Us?</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          At Our Company, we are committed to delivering high-quality,
          innovative, and scalable solutions that help businesses thrive in the
          digital era.
        </p>
      </div>

      {/* Grid Content */}
      <div className="grid lg:grid-cols-[60%_40%] gap-12 items-stretch">
        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-100 hover:bg-lightPrimary p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col"
            >
              <div className="bg-white text-primary p-3 rounded-full inline-flex items-center justify-center mb-4 w-12 h-12 hover:bg-darkPrimary hover:text-white transition duration-300">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Video Section */}
        <div className="rounded-xl overflow-hidden shadow-lg h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-xl"
            src={demoVideo}
          />
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;
