import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Banner from "./sections/Banner";
import About from "./sections/About";
import Menu from "./sections/Menu";
import Specials from "./sections/Specials";
import Testimonials from "./sections/Testimonials";
import MapSection from "./sections/MapSection";
import Footer from "./sections/Footer";
import ScrollToTop from "./components/ScrollToTop";
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 700,
      easing: "ease-in",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="duration-200 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Banner />
      <About />
      <Services />
      <Menu />
      <Specials />
      <Testimonials />
      <MapSection />
      <Footer />
      <ScrollToTop /> 
    </div>
  );
};

export default App;