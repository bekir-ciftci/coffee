import React from "react";
import espressoImg from "../assets/images/coffee_cup.png";
const ServicesData = [
  {
    id: 1,
    img: espressoImg,
    name: "Espresso Pur",
    description:
      "Intensiv, aromatisch, verantwortungsvoll – unser Espresso stammt aus kontrolliertem, nachhaltigem Anbau und bringt dir den reinen Geschmack hochwertiger Bohnen ins Glas.",
    aosDelay: "100",
  },
  {
    id: 2,
    img: espressoImg,
    name: "Barista’s Choice",
    description:
      "Unsere kreativen Signature-Drinks wechseln regelmäßig und vereinen Geschmack, Handwerkskunst und eine Prise Magie. Immer überraschend. Immer mit Liebe serviert.",
    aosDelay: "300",
  },
  {
    id: 3,
    img: espressoImg,
    name: "Plant-Based Delight",
    description:
      "Von cremigem Hafer bis feinem Mandel – unsere pflanzlichen Milchalternativen passen perfekt zu Kaffee und Gewissen. Genuss ohne Kompromisse.",
    aosDelay: "500",
  },
];

const Services = () => {
  return (
    <>
      <span id="services"></span>
      <div className="py-10 bg-light min-h-[700px] overflow-hidden">
        <div className="container">
          {/* Heading */}
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold font-cursive text-brandDark  mb-4">
              Crafted Coffee Moments
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed montserrat text-2xl">
              Handpicked experiences, brewed to perfection
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 md:gap-5 place-items-center">
            {ServicesData.map((service) => (
              <div
                key={service.id}
                data-aos="fade-up"
                data-aos-delay={service.aosDelay}
                className="rounded-2xl bg-white hover:bg-primary hover:text-orange relative shadow-xl duration-300 group max-w-[300px]"
              >
                <div className="h-[122px]">
                  <img
                    src={service.img}
                    alt={service.name}
                    className="max-w-[200px] block mx-auto transform -translate-y-14 group-hover:scale-105 group-hover:rotate-6 duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h1 className="text-xl font-bold">{service.name}</h1>
                  <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
