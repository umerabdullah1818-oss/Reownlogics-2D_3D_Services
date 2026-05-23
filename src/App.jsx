import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WebServices from "./WebServices";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PortfolioGallery from "./Components/PortfolioGallery";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop";
import Navbar from "./Components/NavBar";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<WebServices />} />
        <Route path="/portfolio-gallery" element={<PortfolioGallery />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
