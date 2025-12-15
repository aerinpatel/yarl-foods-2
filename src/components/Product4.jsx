import React, { useState, useRef, useEffect, useCallback } from "react";
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom"; // Import Link for navigation

// --- A custom style tag to hide the scrollbar (no changes needed here) ---
const GlobalStyles = () => (
  <style jsx global>{`
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    .scrollbar-hide {
      -ms-overflow-style: none; /* IE and Edge */
      scrollbar-width: none; /* Firefox */
    }
  `}</style>
);

// --- MODIFIED: The modal now uses the onAddToCart prop ---
const ProductOptionsModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  // This function calls the parent's addToCart logic for a specific variant
  const handleAddToCart = (variant) => {
    const option = {
      unit: variant.size,
      price: variant.originalPrice || variant.price,
      salePrice: variant.originalPrice ? variant.price : null,
      discount: product.discount || "",
    };
    onAddToCart(product, option);
    onClose(); // Close the modal after adding to cart
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/10 bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg shadow-xl w-full max-w-sm relative font-[inter]"
      >
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 cursor-pointer bg-gray-800 text-white rounded-full p-1.5 z-10 hover:bg-gray-600 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="p-4 border-b">
          <h2 className="text-lg font-[poppins] font-semibold text-gray-800">
            {product.name}
          </h2>
        </div>
        <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
          {product.variants.map((variant) => (
            <div
              key={variant.id}
              className="flex items-center justify-between p-3 border rounded-lg"
            >
              <div className="flex items-center gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded-md bg-gray-100"
                />
                <div>
                  <p className="font-[inter] font-medium text-sm">
                    {variant.size}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-gray-800 font-[manrope] font-semibold text-sm">
                      ₹{variant.price.toFixed(2)}
                    </p>
                    {variant.originalPrice && (
                      <p className="text-gray-400 text-xs line-through font-[manrope] font-semibold">
                        ₹{variant.originalPrice.toFixed(2)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleAddToCart(variant)}
                className="border border-[#FF6B21] text-[#FF6B21] cursor-pointer font-[manrope] font-semibold hover:bg-[#FF6B21] hover:text-white transition-colors py-1 px-5 rounded-md text-sm"
              >
                ADD
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- DYNAMIC Product4 COMPONENT ---
const Product4 = ({ products = [], onAddToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Transform the Firestore data
  const transformedProducts = products.map((p) => ({
    ...p,
    id: p.id,
    name: p.title,
    image: p.image || p.gallery?.[0] || "/placeholder.png",
    volume: p.weightPrices?.[0]?.weight || "",
    price: p.weightPrices?.[0]?.salePrice || p.weightPrices?.[0]?.price || p.price,
    variants:
      p.weightPrices?.map((wp, index) => ({
        id: `${p.id}-${index}`,
        size: wp.weight,
        price: parseFloat(wp.salePrice) || parseFloat(wp.price),
        originalPrice: wp.salePrice ? parseFloat(wp.price) : null,
      })) || [
        {
          id: `${p.id}-default`,
          size: p.unit || "Standard",
          price: parseFloat(p.price),
          originalPrice: null,
        },
      ],
  }));

  const handleOpenModal = (product) => setSelectedProduct(product);
  const handleCloseModal = () => setSelectedProduct(null);

  // --- Scroll logic ---
  const checkScroll = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScroll();
      container.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
      return () => {
        container.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, [transformedProducts, checkScroll]);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <>
      <GlobalStyles />
      <section className="py-6 sm:py-1 font-[inter]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-0">
          <div className="relative">
            {canScrollLeft && (
              <button
                onClick={() => handleScroll("left")}
                className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-all hidden sm:flex items-center justify-center -translate-x-4"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
            )}

            <div
              ref={scrollContainerRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide"
            >
              {transformedProducts.map((product) => (
                <div
                  key={product.id}
                  className="snap-start bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col hover:shadow-lg transition-all duration-300 relative group w-48 sm:w-[calc(20%-0.8rem)] flex-shrink-0"
                >
                  <button
                    onClick={() => handleOpenModal(product)}
                    className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-sm cursor-pointer transition-opacity"
                  >
                    <ShoppingCart className="w-4 h-4 text-[#fe9d42]" />

                  </button>
                  {/* Link to product detail page */}
                  <Link
                    to={`/product/${product.id}`}
                    className="w-full h-36 flex items-center justify-center p-4 relative"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </Link>
                  <div className="p-3 flex-grow flex flex-col">
                    <div className="flex-grow">
                      <h3 className="text-sm font-[poppins] font-semibold text-gray-800 leading-tight">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 font-[inter]">
                        {product.volume}
                      </p>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <p className="text-base text-gray-900 font-[manrope] font-semibold">
                        ₹{product.price}
                      </p>
                      <button
                        onClick={() => handleOpenModal(product)}
                        className="border-2 cursor-pointer border-[#fe9d42] bg-orange-50 text-[#fe9d42] font-[manrope] font-semibold py-1.5 px-5 rounded-lg hover:bg-[#fda960] hover:text-white transition-colors text-sm"
                      >
                        ADD
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {canScrollRight && (
              <button
                onClick={() => handleScroll("right")}
                className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-all hidden sm:flex items-center justify-center translate-x-4"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            )}
          </div>
        </div>
      </section>

      <ProductOptionsModal
        product={selectedProduct}
        onClose={handleCloseModal}
        onAddToCart={onAddToCart}
      />
    </>
  );
};

export default Product4;
