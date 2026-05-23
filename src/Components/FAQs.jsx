import React, { useState } from "react";
import { motion } from "framer-motion";

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is the difference between 2D and 3D animation?",
      answer:
        "2D animation involves creating movement in a two-dimensional space, while 3D animation adds depth to three-dimensional objects, providing a more realistic appearance.",
    },
    {
      question: "How do you choose between 2D and 3D animation for a project?",
      answer:
        "The choice between 2D and 3D animation depends on the project's requirements, budget, and desired visual style. 2D is often chosen for simpler, stylized projects, while 3D offers more realism and depth.",
    },
    {
      question: "When and how do we pay for your services?",
      answer:
        "We typically charge on an hourly basis and bill either once or twice a month, as agreed upon. We accept payments through bank transfers, PayPal, Payoneer, and Wise.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="mx-auto px-4 sm:px-6 mb-20 lg:px-[95px]  font-poppins">
      {/* FAQ Heading */}
      <div className="z-10 max-w-4xl mx-auto flex flex-col items-center justify-center text-center mb-16">
        <motion.h1
          className="text-3xl md:text-5xl font-bold leading-none text-primary"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          FAQs
        </motion.h1>
      </div>

      {/* FAQ Items */}
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="overflow-hidden"
          >
            <motion.button
              onClick={() => toggleFAQ(index)}
              className={`w-full px-6 py-5 text-left rounded-xl flex justify-between items-center transition-all duration-300 ${
                activeIndex === index
                  ? "bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg"
                  : "bg-white text-gray-800 hover:bg-blue-50 border border-blue-200 hover:border-blue-300 shadow-sm"
              }`}
              whileHover={{
                scale: activeIndex === index ? 1 : 1.01,
                boxShadow:
                  activeIndex === index
                    ? ""
                    : "0 4px 6px -1px rgba(32, 122, 252, 0.1), 0 2px 4px -1px rgba(32, 122, 252, 0.06)",
              }}
            >
              <span className="font-medium text-lg mr-4">{faq.question}</span>
              <motion.div
                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                  activeIndex === index
                    ? "bg-white text-primary"
                    : "bg-blue-100 text-primary"
                }`}
                initial={false}
                animate={{ rotate: activeIndex === index ? 0 : 0 }}
              >
                <span className="text-xl font-bold">
                  {activeIndex === index ? "-" : "+"}
                </span>
              </motion.div>
            </motion.button>

            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: activeIndex === index ? "auto" : 0,
                opacity: activeIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`${
                activeIndex === index ? "mt-1" : ""
              } px-6 bg-white rounded-lg shadow-inner border border-blue-100`}
            >
              <div className="py-5 text-gray-700 leading-relaxed">
                {faq.answer}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
