import React, { useState } from "react";
import coffeeImg from "../assets/images/coffee_cup.png";
import icedCoffeeImg from "../assets/images/menu/ice_coffee.png";
import cinnamonCoffeeImg from "../assets/images/menu/coffee_cinnamon.png";
import matchaImg from "../assets/images/menu/matcha.png";
import avocadoImg from "../assets/images/menu/avocado.jpg";
import croissantImg from "../assets/images/menu/croissant.jpg";
import birchermuesliImg from "../assets/images/menu/bircher-muesli.jpg";
import yogurtBowlImg from "../assets/images/menu/YogurtBowl.jpg";
import americanpancakesImg from "../assets/images/menu/american_pancakes.webp";
import BendedictImg from "../assets/images/menu/Benedict.jpg";
import burritoImg from "../assets/images/menu/Burrito.jpg";
import frenchtoastImg from "../assets/images/menu/FrenchToast.webp";
import smoothieBowlImg from "../assets/images/menu/SmoothieBowl.jpg";
import dessertImg from "../assets/coffee.png";
import affogatoImg from "../assets/images/menu/affogato.webp";
import bananabreadImg from "../assets/images/menu/banana-bread.webp";
import donutsImg from "../assets/images/menu/donuts.webp";
import EnergyBallsImg from "../assets/images/menu/Energy-Balls.webp";
import lemoncheesecakeImg from "../assets/images/menu/lemon-cheesecake.webp";
import macronsImg from "../assets/images/menu/macrons.webp";
import matchacakeImg from "../assets/images/menu/matchacake.webp";
import schokoCruchImg from "../assets/images/menu/Schoko-Crunch.webp";
import TirmaisuCupImg from "../assets/images/menu/TiramisuCup.webp";
// Produkte nach Kategorie sortiert
const menuData = {
  coffee: [
    { id: 1, name: "Espresso", description: "Strong and bold shot", price: "2.50 €", img: coffeeImg },
    { id: 2, name: "Cappuccino", description: "With frothy milk foam", price: "3.20 €", img: coffeeImg },
    { id: 3, name: "Latte", description: "Creamy and smooth", price: "3.80 €", img: coffeeImg },
    { id: 4, name: "Cinnamon Coffee", description: "Espresso Cinnamon", price: "2.80 €", img: cinnamonCoffeeImg },
    { id: 5, name: "Flat White", description: "Strong and milky", price: "3.60 €", img: coffeeImg },
    { id: 6, name: "Iced Coffee", description: "Cold and energizing", price: "3.90 €", img: icedCoffeeImg },
    { id: 7, name: "Mocha", description: "With chocolate", price: "4.00 €", img: coffeeImg },
    { id: 8, name: "Matcha Latte", description: "Green tea & milk", price: "4.20 €", img: matchaImg },
    { id: 9, name: "Chai Latte", description: "Spiced and cozy", price: "4.10 €", img: coffeeImg },
  ],
  breakfast: [
    { id: 10, name: "Croissant", description: "Buttery & flaky", price: "2.50 €", img: croissantImg },
    { id: 11, name: "Avocado Toast", description: "With sourdough bread", price: "5.80 €", img: avocadoImg },
    { id: 12, name: "Bircher Müsli", description: "With apples & oats", price: "4.90 €", img: birchermuesliImg },
    { id: 13, name: "Yogurt Bowl", description: "Fresh fruits & granola", price: "5.20 €", img: yogurtBowlImg },
    { id: 14, name: "Pancakes", description: "Maple syrup & berries", price: "6.50 €", img: americanpancakesImg },
    { id: 15, name: "Breakfast Burrito", description: "Eggs, veggies, cheese", price: "7.20 €", img: burritoImg },
    { id: 16, name: "Smoothie Bowl", description: "Colorful & healthy", price: "6.80 €", img: smoothieBowlImg },
    { id: 17, name: "Eggs Benedict", description: "Classic with hollandaise", price: "7.50 €", img: BendedictImg },
    { id: 18, name: "French Toast", description: "Sweet morning treat", price: "6.90 €", img: frenchtoastImg },
  ],
  specials: [
    { id: 19, name: "Tiramisu Cup", description: "Espresso-infused layers", price: "4.50 €", img: TirmaisuCupImg },
    { id: 20, name: "Lemon Cheesecake", description: "Tangy & rich", price: "4.80 €", img: lemoncheesecakeImg },
    { id: 21, name: "Affogato", description: "Espresso over ice cream", price: "3.90 €", img: affogatoImg },
    { id: 22, name: "Chocolate Dream", description: "Decadent mousse", price: "4.90 €", img: schokoCruchImg },
    { id: 23, name: "Energy Balls", description: "Vegan and packed with oats", price: "3.00 €", img: EnergyBallsImg },
    { id: 24, name: "Mini Donuts", description: "Assorted flavors", price: "3.60 €", img: donutsImg },
    { id: 25, name: "Banana Bread", description: "Homemade & moist", price: "3.80 €", img: bananabreadImg },
    { id: 26, name: "Iced Matcha Cake", description: "Green tea sweetness", price: "4.20 €", img: matchacakeImg },
    { id: 27, name: "Macaron Mix", description: "French elegance", price: "5.20 €", img: macronsImg },
  ],
};

const categories = [
  { key: "coffee", label: "☕ Kaffee & Getränke" },
  { key: "breakfast", label: "🍳 Frühstück" },
  { key: "specials", label: "🎂 Süßes & Specials" },
];

const Menu = () => {
  const [activeTab, setActiveTab] = useState("coffee");

  return (
    <section id="menu" className="py-20">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold font-cursive text-brandDark mb-4">Unser Menü</h2>
          <p className="text-gray-600 text-xl">Für jeden Moment das Passende</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`px-6 py-2 rounded-full text-lg font-medium transition ${
                activeTab === cat.key
                  ? "bg-brandDark text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid gap-10 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
          {menuData[activeTab].map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-56 object-contain bg-[#f4ede5] p-6 hover:scale-110 duration-200"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 text-sm font-bold text-brandDark rounded-full shadow">
                  {item.price}
                </div>
              </div>
              <div className="p-6 text-center group hover:bg-primary duration-300">
                <h3 className="text-xl font-bold mb-2 group-hover:text-orange-500 duration-300">
                  {item.name}
                </h3>
                <p className="text-sm group-hover:text-orange-500 duration-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
