import React from "react";
import Slider from "react-slick";

const TestimonialData = [
  {
    id: 1,
    name: "Laura Schneider",
    text: "Ich bin absolut begeistert vom Service! Die Lieferung war schnell und die Qualität übertraf meine Erwartungen.",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Jonas Weber",
    text: "Super Kundenbetreuung und ein tolles Produkt. Ich kann es nur weiterempfehlen!",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Miriam Koch",
    text: "Ich hatte eine Frage zur Bestellung und mir wurde innerhalb weniger Minuten freundlich geholfen. Top!",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 4,
    name: "Felix Hartmann",
    text: "Einfach nur genial! Qualität, Preis-Leistung und Kundenservice stimmen hier einfach.",
    img: "https://picsum.photos/103/103",
  },
];

const Testimonials = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="py-10 mb-10">
      <div className="container">
        {/* header section */}
        <div className="mb-10">
          <h2
            data-aos="fade-up"
            className="text-xl sm:text-5xl font-bold font-cursive text-brandDark text-center"
          >
            Testimonials
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed montserrat text-2xl text-center">
            Real voices from satisfied customers – they say that about us
          </p>
        </div>

        {/* Testimonial cards */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialData.map((data) => (
              <div className="my-6" key={data.id}>
                <div className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl bg-primary/10 relative">
                  <div className="mb-4">
                    <img
                      src={data.img}
                      alt={data.name}
                      className="rounded-full w-20 h-20"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-3 text-center">
                      <p className="text-sm text-gray-700 italic">"{data.text}"</p>
                      <h1 className="text-xl font-bold text-black/80 font-cursive2">
                        {data.name}
                      </h1>
                    </div>
                  </div>
                  <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                    ,,
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
