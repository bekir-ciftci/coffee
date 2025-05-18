import React from "react";
import HeroPng from "../assets/images/coffee.png";
import BackgroundImage from "../assets/images/background.jpg";

const Hero = () => {
  return (
    <div
      data-aos="fade-in" data-aos-once="true"
      className="min-h-[700px] sm:min-h-[25vw] bg-cover bg-center overflow-hidden flex justify-center items-center text-white"
      style={{ backgroundImage: `url(${BackgroundImage})` }}
    >
      <div className="container pb-8 sm:pb-0">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* Text Section */}
          <div className="flex flex-col justify-center gap-6 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1">
            <h1
              data-aos="fade-up"
              data-aos-once="true"
              className="text-5xl sm:text-6xl lg:text-7xl montserrat font-bold"
            >
              More Than{" "}
              <span
                data-aos="zoom-out"
                data-aos-delay="300"
                className="text-orange font-cursive font-bold"
              >
                Coffee
              </span>{" "}
              <br/>
              It’s a Daily Ritual.
            </h1>
          </div>

          {/* Image Section */}
          <div
            data-aos="zoom-in"
            data-aos-duration="300"
            className="min-h-[450px] flex justify-center items-center relative order-1 sm:order-2"
          >
            <img
              data-aos-once="true"
              src={HeroPng}
              alt="coffee"
              className="w-[300px] sm:w-[450px] sm:scale-125 mx-auto animate-spin-slow"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
