import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goHome = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
    setIsOpen(false);
  };

  const goPortfolioGallery = () => {
    if (location.pathname === "/portfolio-gallery") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/portfolio-gallery");
    }
    setIsOpen(false);
  };

  const goContact = () => {
    if (location.pathname === "/") {
      const section = document.getElementById("contact");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { scrollToContact: true } });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 shadow-md backdrop-blur-md" : "bg-white/70"
      }`}
    >
      <div className="max-w-full px-4 sm:px-6 lg:px-[95px] py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center space-x-3 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          onClick={goHome}
        >
          <img src={logo} alt="Logo" className="w-[100px] h-auto" />
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <button
            onClick={goHome}
            className="relative hover:text-primary transition group"
          >
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"></span>
          </button>

          <button
            onClick={goContact}
            className="relative hover:text-primary transition group"
          >
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"></span>
          </button>

          <button
            onClick={goPortfolioGallery}
            className="relative hover:text-primary transition group"
          >
            Portfolio
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"></span>
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-primary">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white shadow-md px-6 pb-4 pt-2 space-y-3 text-gray-700 font-medium"
          >
            <button
              onClick={goHome}
              className="block text-left w-full hover:text-primary"
            >
              Home
            </button>
            <button
              onClick={goContact}
              className="block text-left w-full hover:text-primary"
            >
              Contact
            </button>
            <button
              onClick={goPortfolioGallery}
              className="block text-left w-full hover:text-primary"
            >
              Portfolio
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
