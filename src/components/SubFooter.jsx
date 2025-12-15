// src/components/SubFooter.jsx

import React, { useState, useEffect } from 'react';
import { FaChevronUp } from 'react-icons/fa';

// --- Data for payment method icons ---
const paymentMethods = [
  { id: 1, imageUrl: '/visa.png', alt: 'Visa' },
  { id: 2, imageUrl: '/mastercard.png', alt: 'Mastercard' },
  { id: 3, imageUrl: '/paypal.jpeg', alt: 'PayPal' },
  { id: 4, imageUrl: '/american.png  ', alt: 'American Express' },
  { id: 5, imageUrl: '/discover.png', alt: 'Discover' },
];

const SubFooter = () => {
  const [isVisible, setIsVisible] = useState(false);

  // --- Show button when page is scrolled down ---
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className="bg-gray-100 md:px-24 mb-12 sm:mb-0">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            {/* Copyright Notice */}
            <p className="text-sm text-gray-500 mb-4 md:mb-0">
              © 2025-26, Yral Foods. All rights reserved.
            </p>

            {/* Payment Icons */}
            <div className="flex items-center space-x-2 mb-4 md:mt-0">
              {paymentMethods.map((method) => (
                <img
                  key={method.id}
                  src={method.imageUrl}
                  alt={method.alt}
                  className="h-6 w-auto object-contain"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* --- Scroll to Top Button --- */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="hidden md:fixed  bottom-5 right-5 bg-[#FF5023] text-white p-3 cursor-pointer rounded-md shadow-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:ring-opacity-50 transition-all duration-300 ease-in-out"
          aria-label="Go to top"
        >
          <FaChevronUp />
        </button>
      )}
    </>
  );
};

export default SubFooter;
