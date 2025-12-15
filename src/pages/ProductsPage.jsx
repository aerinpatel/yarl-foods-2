// src/components/Products.jsx
import React from "react";
import { AiFillStar } from "react-icons/ai";
import { BsCheckCircleFill } from "react-icons/bs";
import { Heart, Eye, RefreshCcw, ShoppingCart } from "lucide-react";

export default function Products() {
  const products = [
    {
      id: 1,
      brand: "Glamour Gaze",
      name: "Purple Mini Dress",
      price: 4.34,
      originalPrice: 5.0,
      discount: "5% Off",
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=400&fit=crop&crop=center",
      offer: "Limited Time Offer",
      colors: ["#8B7355", "#D2B48C", "#F5F5DC"],
    },
    {
      id: 2,
      brand: "Couture Edge",
      name: "Chic Mini Dress",
      price: 3.4,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=300&h=400&fit=crop&crop=center",
      offer: "Limited Time Offer",
      colors: ["#8B7355", "#D2B48C", "#F5F5DC"],
    },
    {
      id: 3,
      brand: "Urban Chic",
      name: "Stripped Bodycon Dress",
      price: 2.1,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&h=400&fit=crop&crop=center",
      offer: "Limited Time Offer",
      colors: ["#8B7355", "#D2B48C", "#F5F5DC"],
    },
    {
      id: 4,
      brand: "Couture Edge",
      name: "Tie and Dye Chiffon Top",
      price: 2.79,
      originalPrice: 3.0,
      discount: "7% Off",
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center",
      offer: "Limited Time Offer",
      colors: ["#8B7355", "#D2B48C", "#F5F5DC"],
    },
    {
      id: 5,
      brand: "Glamour Gaze",
      name: "Chic Crop Top",
      price: 5.6,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=400&fit=crop&crop=center",
      offer: "Limited Time Offer",
      colors: ["#8B7355", "#D2B48C", "#F5F5DC"],
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto py-10 px-6">
      <h2 className="text-4xl font-serif font-bold mb-12 text-center text-gray-800">
        Products
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-200 rounded-lg cursor-pointer shadow-sm overflow-hidden group hover:shadow-lg transition-all duration-300"
          >
            {/* --- Image Section --- */}
            <div className="relative">
              <a href="/product-details">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[80%] bg-gray-100 object-cover"
                />
              </a>

              {/* Action Icons */}
              <div className="absolute top-2 right-2 flex flex-col items-center">
                <button className="bg-white rounded-full p-2 group/heart cursor-pointer">
                  <Heart className="w-4 h-4 text-[#ff7b1f]" />
                </button>

                <div className="flex flex-col gap-1 mt-1 opacity-0 group-hover:opacity-100 transform translate-y-[-10px] group-hover:translate-y-0 transition-all duration-300 ease-out">
                  <button className="bg-white rounded-full p-2 cursor-pointer">
                    <ShoppingCart className="w-4 h-4 text-[#ff7b1f]" />
                  </button>
                  <button className="bg-white rounded-full p-2 cursor-pointer">
                    <Eye className="w-4 h-4 text-[#ff7b1f]" />
                  </button>
                  <button className="bg-white rounded-full p-2 cursor-pointer">
                    <RefreshCcw className="w-4 h-4 text-[#ff7b1f]" />
                  </button>
                </div>
              </div>

              {/* Rating */}
              <div className="absolute bottom-2 left-2 bg-white px-2 py-1 text-xs font-semibold flex items-center gap-1">
                <AiFillStar className="text-yellow-500" />
                <span>{product.rating}</span>
              </div>
            </div>

            {/* --- Content --- */}
            <a href="/product-details">
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-700 truncate">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500">{product.brand}</p>

                <div className="flex items-baseline gap-2 mt-2">
                  <p className="text-base font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </p>
                  {product.originalPrice && (
                    <>
                      <p className="text-xs text-gray-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </p>
                      <p className="text-xs font-bold text-[#FF5023]">
                        {product.discount}
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Offer */}
              <div className="border-t border-gray-200 p-3 text-green-700 overflow-hidden">
                <div className="text-[#FF7222] text-xs font-semibold group">
                  {/* Marquee container */}
                  <div className="marquee-container w-full">
                    <div className="flex flex-row gap-1 items-center marquee-wrapper">
                      <BsCheckCircleFill className="flex-shrink-0" />
                      <span>{product.offer}</span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
