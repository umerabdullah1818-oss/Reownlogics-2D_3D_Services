import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { portfolioItems } from "../data/PortfolioData";

const CustomArrow = ({ direction, onClick }) => (
  <button
    onClick={onClick}
    className={`absolute top-1/2 transform -translate-y-1/2 z-20 bg-white text-violet-600 hover:bg-violet-600 hover:text-white p-2 rounded-full shadow transition ${
      direction === "left" ? "left-0" : "right-0"
    }`}
  >
    {direction === "left" ? (
      <ChevronLeft size={24} />
    ) : (
      <ChevronRight size={24} />
    )}
  </button>
);

const Portfolio = () => {
  const [visibleSlides, setVisibleSlides] = useState(4);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);
  const navigate = useNavigate();

  const updateVisibleSlides = () => {
    const width = window.innerWidth;
    if (width < 640) setVisibleSlides(1);
    else if (width < 1024) setVisibleSlides(2);
    else setVisibleSlides(4);
  };

  useEffect(() => {
    updateVisibleSlides();
    window.addEventListener("resize", updateVisibleSlides);
    return () => window.removeEventListener("resize", updateVisibleSlides);
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: visibleSlides,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (_, next) => setCurrentSlide(next),
  };

  const handleCardClick = (index) => {
    const target =
      (index - visibleSlides + 1 + portfolioItems.length) %
      portfolioItems.length;
    sliderRef.current?.slickGoTo(target);
  };

  const rightmostIndex =
    (currentSlide + visibleSlides - 1) % portfolioItems.length;

  return (
    <section className="bg-white py-20 px-6 sm:px-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold leading-none mb-4">
          Our <span className="text-primary">Portfolio</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg ">
          We design original brands and visual systems that stand out.
        </p>
      </div>

      <div className="relative z-10">
        <CustomArrow
          direction="left"
          onClick={() => sliderRef.current?.slickPrev()}
        />
        <Slider {...settings} ref={sliderRef}>
          {portfolioItems.map((item, index) => {
            const isRightmost = index === rightmostIndex;
            return (
              <motion.div
                key={item.id}
                onClick={() => handleCardClick(index)}
                animate={{
                  height: isRightmost ? 400 : 250,
                  marginTop: isRightmost ? 0 : 150,
                }}
                transition={{ duration: 0.5 }}
                className="px-2 cursor-pointer"
              >
                <motion.div
                  className="rounded-xl overflow-hidden shadow-lg w-full h-full border border-violet-200"
                  whileHover={{ scale: 1.03 }}
                >
                  <img
                    src={item.image}
                    alt={`portfolio-${item.id}`}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </Slider>
        <CustomArrow
          direction="right"
          onClick={() => sliderRef.current?.slickNext()}
        />
      </div>

      <motion.button
        className="px-8 py-3 bg-primary hover:bg-darkPrimary text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg shadow-violet-200/50 flex items-center mx-auto mt-[60px]"
        whileHover={{ scale: 1.05 }}
        onClick={() => {
          navigate("/portfolio-gallery");
        }}
      >
        View All Projects
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 ml-2"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </motion.button>
    </section>
  );
};

export default Portfolio;
