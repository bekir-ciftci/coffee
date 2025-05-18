import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import FooterBg from "../assets/website/coffee-footer.jpg";

const FooterLinksImportant = [
  { title: "Home", link: "/#" },
  { title: "About", link: "/#about" },
  { title: "Contact", link: "/#contact" },
  { title: "Blog", link: "/#blog" },
];

const FooterLinksQuick = [
  { title: "Menu", link: "/#menu" },
  { title: "Events", link: "/#events" },
  { title: "Gallery", link: "/#gallery" },
  { title: "FAQ", link: "/#faq" },
];

const bgImage = {
  backgroundImage: `url(${FooterBg})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  minHeight: "400px",
  width: "100%",
};

const Footer = () => {
  return (
    <footer style={bgImage} className="text-white">
      <div className="bg-black/50 min-h-[400px]">
        <div className="container mx-auto grid md:grid-cols-3 gap-8 py-12 px-6">
          {/* Company Details */}
          <div className="py-4 px-4">
            <a
              href="#"
              className="font-semibold tracking-widest text-3xl font-cursive inline-block mb-4 text-orange"
            >
              Roast & Ritual
            </a>
            <p className="mb-6 max-w-xs leading-relaxed">
              Crafted Coffee, Cozy Vibes, Unforgettable Moments – Your Perfect
              Espresso Escape
            </p>
            <a
              href="https://www.youtube.com/channel/UC1H-a1MKEFXRiFlGNLcy7gQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#3d2517] py-2 px-5 rounded-full text-sm hover:bg-orange transition-colors duration-300"
            >
              Visit our YouTube Channel
            </a>
          </div>

          {/* Important Links */}
          <div className="py-4 px-4">
            <h2 className="text-xl font-semibold mb-4">Important Links</h2>
            <ul className="space-y-3">
              {FooterLinksImportant.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.link}
                    className="hover:text-primary transition-colors duration-200"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Address */}
          <div className="py-4 px-4">
            {/* Address */}
            <h2 className="text-xl font-semibold mb-4">Contact</h2>
            <address className="not-italic space-y-2 text-gray-300">
              <p>Marienplatz 1, 80331 München</p>
              <p>Telefon: +49 89 1234567</p>
              <p>Email: kontakt@coffeecafe.de</p>
            </address>

            {/* Social Links */}
            <div className="flex items-center gap-5 mt-6">
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-orange transition-colors duration-200"
              >
                <FaInstagram className="text-3xl" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-orange transition-colors duration-200"
              >
                <FaFacebook className="text-3xl" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-orange transition-colors duration-200"
              >
                <FaLinkedin className="text-3xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 text-center py-6 text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Roast & Ritual. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
