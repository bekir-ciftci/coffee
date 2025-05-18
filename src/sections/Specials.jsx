import React from "react";
import Slider from "react-slick";

import product1 from "../assets/images/products/premium_arabica.png";
import product2 from "../assets/images/products/house_blend.png";
import product3 from "../assets/images/products/coffee_cup.png";
import product4 from "../assets/images/products/candle.png";
const specials = [
  {
    id: 1,
    name: "Premium Arabica Beans",
    price: "15.99 €",
    img: product1,
  },
  {
    id: 2,
    name: "Coffee Vanila Candle",
    price: "5.49 €",
    img: product4,
  },
  {
    id: 3,
    name: "Reusable Coffee Cup",
    price: "2.99 €",
    img: product3,
  },
  {
    id: 4,
    name: "House Blend 500g",
    price: "13.20 €",
    img: product2,
  },
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 2 },
    },
    {
      breakpoint: 640,
      settings: { slidesToShow: 1 },
    },
  ],
};

const Specials = () => {
  return (
    <section id="specials" className="py-16">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2
            className="text-5xl font-bold font-cursive text-brandDark  mb-4"
            data-aos="fade-in"
          >
            Special Products
          </h2>
          <p
            className="text-gray-600 mb-6 leading-relaxed montserrat text-2xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Discover exclusive items in our store – made for true coffee lovers.
          </p>
        </div>

        {/* Slider */}
        <Slider {...sliderSettings}>
          {specials.map((item, i) => (
            <div
              key={item.id}
              className="p-4"
              data-aos="zoom-in"
              data-aos-delay={i * 100}
            >
              <div className="bg-white shadow-xl rounded-2xl p-6 text-center hover:shadow-2xl duration-300 group">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-32 h-32 object-contain mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-primary text-xl font-bold mt-2">
                  {item.price}
                </p>
                <button className="mt-4 px-5 py-2 rounded-full bg-primary text-white hover:bg-orange transition duration-300">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Specials;
