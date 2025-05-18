import React from "react";
import BannerImg from "../assets/images/coffee_cup.png";
import { GiCoffeeBeans } from "react-icons/gi";
import { FaCoffee } from "react-icons/fa";
import { MdCoffeeMaker } from "react-icons/md";

const Banner = () => {
  return (
    <>
      <span id="about"></span>
      <div>
        <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0 ">
          <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Image section */}
              <div data-aos="zoom-in">
                <img
                  src={BannerImg}
                  alt="coffee cup"
                  className="max-w-[430px] w-full mx-auto drop-shadow-[-6px_-6px_10px_rgba(1,1,1,1)] hover:scale-105 duration-200"
                />
              </div>

              {/* Text section */}
              <div className="flex flex-col justify-center gap-6 sm:pt-0">
                <h2
                  data-aos="fade-up"
                  className="text-xl sm:text-5xl font-bold font-cursive text-brandDark"
                >
                  Crafted with Care,
                </h2>
                <h2
                  data-aos="fade-up"
                  className="text-xl sm:text-5xl font-bold font-cursive text-brandDark"
                >
                  Poured with Purpose
                </h2>
                <p
                  data-aos="fade-up"
                  className="text-xl text-gray-500 tracking-wide leading-7"
                >
                  At <span className="font-cursive font-bold text-orange">Roast & Ritual</span>, coffee is more than a beverage—it's a moment of intention. From bean to brew, every cup tells a story of craftsmanship, warmth, and connection.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  {/* Left side with icons */}
                  <div className="space-y-5">
                    <div data-aos="fade-up" className="flex items-center gap-3">
                      <GiCoffeeBeans className="h-12 w-12 shadow-sm p-3 rounded-full bg-orange-400" />
                      <span className="text-lg sm:text-2xl">Ethically Sourced Beans</span>
                    </div>
                    <div
                      data-aos="fade-up"
                      data-aos-delay="300"
                      className="flex items-center gap-3"
                    >
                      <FaCoffee className="text-2xl h-12 w-12 shadow-sm p-3 rounded-full bg-orange-400" />
                      <span className="text-lg sm:text-2xl">Signature Hot Brews</span>
                    </div>
                    <div
                      data-aos="fade-up"
                      data-aos-delay="500"
                      className="flex items-center gap-3"
                    >
                      <MdCoffeeMaker className="text-4xl h-12 w-12 shadow-sm p-3 rounded-full bg-orange-400" />
                      <span className="text-lg sm:text-2xl">Chilled Coffee Creations</span>
                    </div>
                  </div>

                  {/* Right side with tea callout */}
                  <div
                    data-aos="slide-left"
                    className="border-l-4 border-primary/50 pl-6 space-y-2"
                  >
                    <h1 className="text-3xl font-bold font-cursive text-brandDark">
                      Not Just for Coffee Lovers
                    </h1>
                    <p className="text-xl text-gray-500">
                      Whether you're drawn to the floral notes of tea or the bold kick of espresso — here, every sip is a celebration of flavor, care, and quiet joy.
                    </p>
                  </div>
                </div>
              </div>
              {/* End text */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
