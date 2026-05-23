import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaFacebook } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";
import { GrInstagram } from "react-icons/gr";
const Footer = () => {
  // State for toggle buttons
  const [validated, setValidated] = useState(false);

  const [selectedSeeking, setSelectedSeeking] = useState("");
  const [selectedHearAbout, setSelectedHearAbout] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    seeking: "",
    hear_about: "",
  });

  const changeHandler = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files && files.length > 0 ? files[0] : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setValidated(true);

    if (
      !selectedSeeking ||
      !selectedHearAbout ||
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    const payload = {
      ...formData,
      seeking: selectedSeeking,
      hear_about: selectedHearAbout,
    };

    const formPayload = new FormData();
    Object.keys(payload).forEach((key) => {
      formPayload.append(key, payload[key]);
    });
    fetch("https://reownlogics.com/api/contact/submit", {
      method: "POST",
      body: formPayload,
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
    setSelectedSeeking("");
    setSelectedHearAbout("");
    setValidated(false);
  };
  const errorTextClass = "text-red-500 text-sm mt-1";

  // State for scroll-to-top button visibility
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollButton(true);
      } else {
        setShowScrollButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div id="contact" className="   relative overflow-hidden">
      {/* Main Contact Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left Side */}
            <div className="p-12 bg-gradient-to-br from-primary to-lightPrimary text-white">
              <motion.h2
                className="text-3xl md:text-4xl font-bold mb-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Let Us Know What You're Looking for, We'll Build it for You
              </motion.h2>

              <div className="space-y-6">
                <motion.div
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="bg-white bg-opacity-20 p-3 rounded-full mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <span className="text-lg">+92 325 8999987</span>
                </motion.div>

                <motion.div
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <div className="bg-white bg-opacity-20 p-3 rounded-full mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <span className="text-lg">hr@reownlogics.com</span>
                </motion.div>

                <motion.div
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="bg-white bg-opacity-20 p-3 rounded-full mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <span className="text-lg">
                    118-k, Mamdoot Block Mustafa Town, Lahore
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Right Side - Form */}
            <form onSubmit={handleSubmit} noValidate>
              <div className="p-12">
                {/* Seeking */}
                <motion.div className="mb-8">
                  <strong className="block text-lg font-semibold text-gray-800 mb-3">
                    What are you seeking?{" "}
                    <span className="text-red-500">*</span>
                  </strong>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Fixed Gigs",
                      "Staff Augmentation",
                      "Dedicated Team",
                      "Career Opportunities",
                    ].map((option) => (
                      <motion.button
                        key={option}
                        type="button"
                        onClick={() => setSelectedSeeking(option)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedSeeking === option
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-lighterPrimary hover:text-darkPrimary"
                        }`}
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>
                  {validated && !selectedSeeking && (
                    <p className={errorTextClass}>Please select an option.</p>
                  )}
                </motion.div>

                {/* Hear About */}
                <motion.div className="mb-8">
                  <strong className="block text-lg font-semibold text-gray-800 mb-3">
                    How did you hear about Reownlogics?{" "}
                    <span className="text-red-500">*</span>
                  </strong>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Social Media",
                      "Google Search",
                      "Data Scrapping",
                      "Email from Reownlogics",
                      "Others",
                      "Recommendation",
                      "Clutch.co/Good Firms",
                    ].map((option) => (
                      <motion.button
                        key={option}
                        type="button"
                        onClick={() => setSelectedHearAbout(option)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedHearAbout === option
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-lighterPrimary hover:text-darkPrimary"
                        }`}
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>
                  {validated && !selectedHearAbout && (
                    <p className={errorTextClass}>Please select an option.</p>
                  )}
                </motion.div>

                {/* Name + Email */}
                <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <input
                      type="text"
                      placeholder="Name"
                      name="name"
                      value={formData.name}
                      onChange={changeHandler}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:outline-none ${
                        validated && !formData.name.trim()
                          ? "border-red-500 focus:ring-red-300"
                          : "border-gray-300 focus:ring-lightPrimary"
                      }`}
                    />
                    {validated && !formData.name.trim() && (
                      <p className={errorTextClass}>Please enter your name.</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      name="email"
                      value={formData.email}
                      onChange={changeHandler}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:outline-none ${
                        validated && !formData.email.trim()
                          ? "border-red-500 focus:ring-red-300"
                          : "border-gray-300 focus:ring-lightPrimary"
                      }`}
                    />
                    {validated && !formData.email.trim() && (
                      <p className={errorTextClass}>
                        Please enter a valid email.
                      </p>
                    )}
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div className="mb-6">
                  <input
                    type="text"
                    placeholder="Number"
                    name="phone"
                    value={formData.phone}
                    onChange={changeHandler}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:outline-none ${
                      validated && !formData.phone.trim()
                        ? "border-red-500 focus:ring-red-300"
                        : "border-gray-300 focus:ring-lightPrimary"
                    }`}
                  />
                  {validated && !formData.phone.trim() && (
                    <p className={errorTextClass}>
                      Please enter your phone number.
                    </p>
                  )}
                </motion.div>

                {/* Message */}
                <motion.div className="mb-6">
                  <textarea
                    placeholder="Message"
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={changeHandler}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:outline-none ${
                      validated && !formData.message.trim()
                        ? "border-red-500 focus:ring-red-300"
                        : "border-gray-300 focus:ring-lightPrimary"
                    }`}
                  ></textarea>
                  {validated && !formData.message.trim() && (
                    <p className={errorTextClass}>Please enter a message.</p>
                  )}
                </motion.div>

                {/* Submit */}
                <motion.div>
                  <button
                    className="w-full bg-primary hover:bg-darkPrimary text-white font-bold py-3 px-6 transition-all transform hover:scale-105 shadow-lg rounded-xl"
                    type="submit"
                  >
                    Send Message
                  </button>
                </motion.div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Newsletter & Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        {/* Newsletter */}
        <div className="bg-gradient-to-r from-lightestPrimary to-lighterPrimary rounded-3xl p-8 md:p-12 text-white shadow-xl mb-16 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-darkPrimary rounded-full opacity-20"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-darkPrimary rounded-full opacity-20"></div>

          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src="../../assets/logo.png"
                alt="Reownlogics"
                className="h-12 mb-6"
              />
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-darkerPrimary">
                Subscribe Newsletter
              </h2>
              <p className="text-darkerPrimary">
                Subscribe to our newsletter and unlock a world of exclusive
                benefits. Be the first to know about our latest products,
                special promotions, and exciting updates.
              </p>
            </div>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email address.."
                className="w-full px-6 py-4 pr-32 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <button
                type="button"
                className="absolute right-2 top-2 bg-white text-darkPrimary font-bold py-2 px-6 rounded-full hover:bg-gray-100 transition"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Locations */}
          {[
            {
              country: "Pakistan",
              address: "118-k, Mamdoot Block Mustafa Town, Lahore",
              phone: "+92 325 8999987",
            },
            {
              country: "Dubai",
              address: "Prime tower business bay, Dubai",
              phone: "+971 56 420 5647",
            },
            {
              country: "USA",
              address: "1942 Broadway STE 314C #17541",
              phone: "+1 720 816 3721",
            },
          ].map((location, index) => (
            <motion.div
              key={location.country}
              className="flex items-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-violet-100 p-2 rounded-full mr-4 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-darkPrimary"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800">
                  {location.country}
                </h3>
                <p className="text-gray-600">{location.address}</p>
                <p className="text-gray-600">{location.phone}</p>
              </div>
            </motion.div>
          ))}

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-bold text-lg text-gray-800 mb-4">
              Social links
            </h3>

            <div className="flex space-x-4">
              {[
                {
                  name: "Facebook",
                  icon: <FaFacebook className="h-5 w-5 text-darkPrimary" />,
                },
                {
                  name: "LinkedIn",
                  icon: <FaLinkedinIn className="h-5 w-5 text-darkPrimary" />,
                },
                {
                  name: "Instagram",
                  icon: <GrInstagram className="h-5 w-5 text-darkPrimary" />,
                },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  className="bg-lighterPrimary p-3 rounded-full hover:bg-lightPrimary transition"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-gray-200 pt-6 pb-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="text-gray-600 mb-4 md:mb-0">
            © 2025 All Rights Reserved by Reownlogics
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-600 hover:text-primary transition">
              Terms and Services
            </a>
            <a href="#" className="text-gray-600 hover:text-primary transition">
              Policy
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button - Conditionally rendered */}
      {showScrollButton && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-primary text-white p-3 rounded-full shadow-lg hover:bg-darkerPrimary transition transform hover:scale-110 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </motion.button>
      )}
    </div>
  );
};

export default Footer;
