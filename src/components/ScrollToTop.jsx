import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import 'animate.css';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(window.pageYOffset > 300);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="animate__animated animate__fadeInUp fixed bottom-8 right-8 z-50 bg-primary p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="text-orange-500 w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default ScrollToTop;
