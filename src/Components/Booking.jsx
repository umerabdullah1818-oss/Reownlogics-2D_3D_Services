import React from "react";
import bgImage from "../../assets/booking-bg.jpg"; // or use a direct URL

const Booking = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat min-h-[60vh] flex items-center justify-center px-6 py-20"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Book an Appointment
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Need expert guidance or a dedicated session with our team? <br />
          Book an appointment at your convenience and let us assist you with
          tailored solutions.
        </p>
        <a
          href="#contact"
          className="inline-block bg-white text-primary font-semibold py-3 px-6 rounded-full shadow hover:bg-lighterPrimary transition"
        >
          Book Now
        </a>
      </div>
    </section>
  );
};

export default Booking;
