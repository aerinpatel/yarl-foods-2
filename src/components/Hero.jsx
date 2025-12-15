import React, { useEffect, useState } from "react";

const images = ["11.png", "12.png", "13.png"];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* INTERNAL CSS HERE */}
      <style>{`
        /* Default Mobile Height */
        .hero-banner {
          height: 150px;
        }

        /* Tablets & Small Devices (≥ 640px) */
        @media (min-width: 640px) {
          .hero-banner {
            height: 350px;
          }
        }

        /* Medium devices ≥ 768px */
        @media (min-width: 768px) {
          .hero-banner {
            height: 420px;
          }
        }

        /* Desktop ≥ 1024px */
        @media (min-width: 1024px) {
          .hero-banner {
            height: 470px; /* Your standard desktop height */
          }
        }

        /* Large Monitors ≥ 1800px */
        @media (min-width: 1800px) {
          .hero-banner {
            height: 650px; /* Bigger banner for large monitors */
          }
        }

        /* Extra Large / Ultra-wide ≥ 2400px */
        @media (min-width: 2400px) {
          .hero-banner {
            height: 800px; /* Perfect for 37-inch screens */
          }
        }
      `}</style>

      <div className="w-full">
        <div className="max-w-[2200px] mx-auto">
          <div className="relative w-full overflow-hidden hero-banner">
            {/* Slider */}
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Banner ${i + 1}`}
                  className="w-full h-full object-cover flex-shrink-0"
                />
              ))}
            </div>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3">
              {images.map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === i ? "bg-white scale-110" : "bg-white/50"
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
