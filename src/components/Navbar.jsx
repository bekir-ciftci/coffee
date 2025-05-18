import React from "react";
import { FaCoffee } from "react-icons/fa";
import CoffeeLogo from "../assets/images/coffee_logo.png";
const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "About",
    link: "/#about",
  },
  {
    id: 3,
    name: "Services",
    link: "/#services",
  },
  {
    id: 4,
    name: "Menu",
    link: "/#menu",
  },
];
const Navbar = () => {
  return (
    <>
      <div data-aos="fade-in" data-aos-once="true" className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-brandDark to-brandDark/80 shadow-md text-white-50">

        <div className="container py-2">
          <div className="flex justify-between items-center">
            {/* Logo section */}
            <div data-aos="fade-down" data-aos-once="true">
              <a
                href="#"
                className="font-bold text-2xl sm:text-3xl flex justify-center items-center gap-2 tracking-wider font-cursive text-orange"
              >
                <img
                  src={CoffeeLogo}
                  alt="Coffee Logo"
                  className="w-10 h-10 sm:w-14 sm:h-14"
                />
                Roast & Ritual
              </a>
            </div>

            {/* Link section */}
            <div
              data-aos="fade-down"
              data-aos-once="true"
              data-aos-delay="300"
              className="flex justify-between items-center gap-4"
            >
              <ul className="hidden sm:flex items-center gap-4">
                {Menu.map((menu) => (
                  <li key={menu.id}>
                    <a
                      href={menu.link}
                      className="inline-block text-xl py-4 px-4 text-white/70 hover:text-orange duration-200 font-bold"
                    >
                      {menu.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;