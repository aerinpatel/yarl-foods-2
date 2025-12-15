import React, { useState } from "react";
import {
  FaFacebookF,
  FaGoogle,
  FaTwitter,
  FaInstagram,
  FaTiktok,
  FaLinkedinIn,
  FaAndroid,
  FaApple,
} from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import logoImage from "/logo.png";

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-gray-100 text-gray-700">
      <div className="container mx-auto px-2 sm:pl-10 py-8 sm:py-12">
        {/* --- Desktop View: Grid Layout --- */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Column 1: About */}
          <div className="space-y-4 col-span-2">
            <div className="flex items-center">
              <a href="/">
                <img
                  src={logoImage}
                  alt="Yral Foods Logo"
                  className="h-10 w-auto"
                />
              </a>
              <span className="ml-2 text-2xl text-gray-800 font-semibold font-['poppins']">
                Yral Foods
              </span>
            </div>

            <p className="text-sm font-regular font-['Inter']">
              Yral Foods Bringing trusted Indian flavours to global homes at an
              Indian MRP! Delivering FSSAI-certified products with reliable
              international shipping. Trusted brands, fair pricing, and familiar
              taste—because comfort should travel with you.
            </p>

            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61579063925252"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#fda960]"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://x.com/yralfoods"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#fda960]"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com/yralfoods/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#fda960]"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/company/yral-foods/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#fda960]"
              >
                <FaLinkedinIn />
              </a>
            </div>
            <div className="flex text-sm font-['Inter']">
              Will be Available on
              <FaApple size={18} className="mx-1 text-gray-500" /> and{" "}
              <FaAndroid size={20} className="mx-1 text-gray-500" /> soon.
            </div>
          </div>

          <div className="hidden md:flex"></div>

          {/* Column 2: Useful Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg font-['manrope']">
              Useful Links
            </h4>
            <ul className="space-y-2 text-sm font-regular font-['Inter']">
              <li>
                <a
                  href="/about"
                  className="hover:text-[#fda960] hover:underline"
                >
                  About us
                </a>
              </li>
              <li>
                <a
                  href="/collection"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/offers"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Offers
                </a>
              </li>
              <li>
                <a
                  href="/careers"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="/vender"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Vendor Registration
                </a>
              </li>
              <li>
                <a
                  href="/partner"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Partner
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Help & Support */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg font-['manrope']">
              Help & Support
            </h4>
            <ul className="space-y-2 text-sm font-regular font-['Inter']">
              <li>
                <a
                  href="/account"
                  className="hover:text-[#fda960] hover:underline"
                >
                  My Account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#fda960] hover:underline">
                  Raise Tickets
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-[#fda960] hover:underline">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/return"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Shipping & Return
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/term"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Community */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg font-['manrope']">
              Community & Shipping
            </h4>
            <ul className="space-y-2 text-sm font-regular font-['Inter']">
              <li>
                <a
                  href="/review"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#fda960] hover:underline">
                  Recipes
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Blogs
                </a>
              </li>
              <li>
                <a
                  href="/tracking-order"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Tracking Order
                </a>
              </li>
              <li>
                <a
                  href="/deliverable-countries"
                  className="hover:text-[#fda960] hover:underline"
                >
                  Deliverable Countries
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* --- Mobile View (Accordion) --- */}
        <div className="md:hidden divide-y divide-gray-300">
          {/* About */}
          <div>
            <button
              onClick={() => toggleSection("about")}
              className="w-full flex justify-between items-center py-3 text-left font-bold text-gray-800"
            >
              About{" "}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === "about" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openSection === "about" && (
              <div className="px-2 pb-3 text-sm space-y-2">
                <div className="flex items-center">
                  <img
                    src={logoImage}
                    alt="Yral Foods Logo"
                    className="h-8 w-auto"
                  />
                  <span className="ml-2 text-lg font-bold text-gray-800">
                    Yral Foods
                  </span>
                </div>
                <p>
                  Yral Foods
Bringing trusted Indian flavours to global homes at an Indian MRP!
Delivering FSSAI-certified products with reliable international shipping.
Trusted brands, fair pricing, and familiar taste—because comfort should travel with you.
                </p>
                <div className="flex text-sm font-['Inter']">
                  Will be Available on
                  <FaApple size={18} className="mx-1 text-gray-500" /> and{" "}
                  <FaAndroid size={20} className="mx-1 text-gray-500" /> soon.
                </div>
              </div>
            )}
          </div>

          {/* Useful Links */}
          <div>
            <button
              onClick={() => toggleSection("useful")}
              className="w-full flex justify-between items-center py-3 text-left font-bold text-gray-800"
            >
              Useful Links{" "}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === "useful" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openSection === "useful" && (
              <ul className="px-2 pb-3 space-y-2 text-sm">
                <li>
                  <a href="/about">About us</a>
                </li>
                <li>
                  <a href="/collection">Products</a>
                </li>
                <li>
                  <a href="/offers">Offers</a>
                </li>
                <li>
                  <a href="/careers">Careers</a>
                </li>
                <li>
                  <a href="/vender">Vendor Registration</a>
                </li>
                <li>
                  <a href="/partner">Partner</a>
                </li>
              </ul>
            )}
          </div>

          {/* Help & Support */}
          <div>
            <button
              onClick={() => toggleSection("help")}
              className="w-full flex justify-between items-center py-3 text-left font-bold text-gray-800"
            >
              Help & Support{" "}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === "help" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openSection === "help" && (
              <ul className="px-2 pb-3 space-y-2 text-sm">
                <li>
                  <a href="/account">My Account</a>
                </li>
                <li>
                  <a href="#">Raise Tickets</a>
                </li>
                <li>
                  <a href="/faq">FAQ</a>
                </li>
                <li>
                  <a href="/contact">Contact Us</a>
                </li>
                <li>
                  <a href="/return">Shipping & Return</a>
                </li>
                <li>
                  <a href="/privacy">Privacy Policy</a>
                </li>
                <li>
                  <a href="/term">Terms & Conditions</a>
                </li>
              </ul>
            )}
          </div>

          {/* Community */}
          <div>
            <button
              onClick={() => toggleSection("customer")}
              className="w-full flex justify-between items-center py-3 text-left font-bold text-gray-800"
            >
              Community & Shipping{" "}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === "customer" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openSection === "customer" && (
              <ul className="px-2 pb-3 space-y-2 text-sm">
                <li>
                  <a href="/review">Testimonials</a>
                </li>
                <li>
                  <a href="#">Recipes</a>
                </li>
                <li>
                  <a href="/blog">Blogs</a>
                </li>
                <li>
                  <a href="/tracking-order">Tracking Order</a>
                </li>
                <li>
                  <a href="/deliverable-countries">Deliverable Countries</a>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* --- New Line Added Here --- */}
      <div className="text-center py-4 text-sm text-gray-600 font-['Inter'] border-t border-gray-200"></div>
    </footer>
  );
};

export default Footer;
