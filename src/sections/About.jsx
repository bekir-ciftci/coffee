import React from "react";
import aboutImg from "../assets/images/about_us.png";

const About = () => {
  return (
    <section id="about" className="py-16">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        <div data-aos="fade-right" className="flex-1">
          <img
            src={aboutImg}
            alt="About Coffee"
            className="rounded-3xl shadow-lg w-full max-w-md mx-auto hover:scale-105 duration-200"
          />
        </div>
        <div data-aos="fade-left" className="flex-1 text-center md:text-left">
          <h2 className="text-5xl font-bold font-cursive text-brandDark  mb-4">
            About Our Coffee
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed montserrat text-2xl">
            At <strong className="font-bold font-cursive text-orange">Roast & Ritual</strong>, we’ve been perfecting the art of coffee since 1975. For us, coffee is more than just a drink—it’s a tradition, a quiet pause, and a bridge between hearts. With every cup, we aim to bring you not only great taste but also a moment to savor.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed montserrat text-2xl">
            Our beans are ethically sourced, carefully selected, and roasted with dedication to create rich, flavorful brews. Whether you’re enjoying a peaceful moment alone or connecting with friends, we’re here to make each coffee experience truly memorable.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed montserrat text-2xl">
            We believe coffee is more than just a drink — it’s a ritual, a moment of peace, a spark
            of connection. At <strong className="font-bold font-cursive text-orange">Roast & Ritual</strong>, we roast with passion and serve with
            heart. Our beans are ethically sourced, hand-picked, and brewed to perfection.
          </p>
          <button className="mt-4 bg-primary text-white px-6 py-2 rounded-full hover:bg-orange transition duration-300 montserrat text-2xl">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
