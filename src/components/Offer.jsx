import React, { useState, useCallback } from "react";
import { Search, ShoppingCart, User } from "lucide-react";

// --- MOCK DATA ---
// Mock currency context values
const MOCK_CURRENCY_SYMBOL = "$";

// Mock Product Data - Only items that are on sale/offer
const mockOfferProducts = [
  {
    id: "p101",
    title: "Premium Turmeric Powder (Haldi)",
    image: "/img1.png",
    variants: [
      {
        id: "v101-200g",
        size: "200g",
        title: "Premium Turmeric Powder (Haldi)",
        price: 3.99,
        originalPrice: 5.99,
      },
      {
        id: "v101-500g",
        size: "500g",
        title: "Premium Turmeric Powder (Haldi)",
        price: 7.49,
        originalPrice: 9.99,
      },
    ],
  },
  {
    id: "p102",
    title: "Authentic Saffron Threads - Grade A",
    image: "/img2.png",
    variants: [
      {
        id: "v102-1g",
        size: "1g",
        title: "Authentic Saffron Threads - Grade A",
        price: 15.0,
        originalPrice: 20.0,
      },
    ],
  },
  {
    id: "p103",
    title: "Organic Basmati Rice - Aged",
    image: "/img3.png",
    variants: [
      {
        id: "v103-1kg",
        size: "1kg",
        title: "Organic Basmati Rice - Aged",
        price: 5.99,
        originalPrice: 8.99,
      },
      {
        id: "v103-5kg",
        size: "5kg",
        title: "Organic Basmati Rice - Aged",
        price: 25.0,
        originalPrice: 35.0,
      },
    ],
  },
  {
    id: "p104",
    title: "Masala Chai Tea Blend",
    image: "/img4.png",
    variants: [
      {
        id: "v104-100g",
        size: "100g",
        title: "Masala Chai Tea Blend",
        price: 4.5,
        originalPrice: 6.0,
      },
    ],
  },
  {
    id: "p105",
    title: "Assorted Indian Sweets Box",
    image: "/img5.png",
    variants: [
      {
        id: "v105-small",
        size: "Small Box",
        title: "Assorted Indian Sweets Box",
        price: 12.99,
        originalPrice: 17.99,
      },
      {
        id: "v105-large",
        size: "Large Box",
        title: "Assorted Indian Sweets Box",
        price: 24.99,
        originalPrice: 34.99,
      },
    ],
  },
  {
    id: "p106",
    title: "Pickle Combo Pack (3 Jars)",
    image: "/img1.png",
    variants: [
      {
        id: "v106-combo",
        size: "Combo Pack",
        title: "Pickle Combo Pack (3 Jars)",
        price: 18.0,
        originalPrice: 25.0,
      },
    ],
  },
];

// --- Helper Components ---

const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      /* Google Fonts */
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&family=Poppins:wght@500;600&display=swap');

      .scrollbar-hide::-webkit-scrollbar { display: none; }
      .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

      /* Typography utility classes */
      .font-heading {
        font-family: 'Poppins', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600; /* Semibold */
      }

      .font-body {
        font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 400;
      }

      .font-highlight {
        font-family: 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600; /* Semibold */
      }
    `,
    }}
  />
);

const QuantityControl = ({ onAdd, onRemove, quantity }) => (
  <div className="flex items-center justify-around w-[105px] h-[35px] border-2 border-[#FE9D42] rounded-lg text-sm shadow-md bg-white font-body">
    {/* OnRemove: Decrement quantity (or remove if quantity becomes 0) */}
    <button
      onClick={onRemove}
      className="px-3 py-1 text-[#FE9D42] cursor-pointer font-bold text-lg hover:bg-[#FFE7C7] rounded-l-md h-full transition-colors active:bg-[#FED8A7]"
    >
      -
    </button>
    <span className="font-highlight text-gray-800">{quantity}</span>
    {/* OnAdd: Increment quantity */}
    <button
      onClick={onAdd}
      className="px-3 py-1 text-[#FE9D42] cursor-pointer font-bold text-lg hover:bg-[#FFE7C7] rounded-r-md h-full transition-colors active:bg-[#FED8A7]"
    >
      +
    </button>
  </div>
);

const OffersPage = () => {
  const [cartQuantities, setCartQuantities] = useState({}); // { 'v101-200g': 1, 'v104-100g': 3, ... }

  const getVariantQuantity = useCallback(
    (variantId) => {
      return cartQuantities[variantId] || 0;
    },
    [cartQuantities]
  );

  // Core function to update the cart quantities
  const handleUpdateCart = useCallback((variant, delta) => {
    setCartQuantities((prev) => {
      const currentQuantity = prev[variant.id] || 0;
      const newQuantity = Math.max(0, currentQuantity + delta);

      const newCart = { ...prev };
      if (newQuantity > 0) {
        newCart[variant.id] = newQuantity;
      } else {
        // Remove variant from cart if quantity hits zero
        delete newCart[variant.id];
      }
      console.log(
        `Updated cart: ${variant.title} (${variant.size}) count is now ${newQuantity}. Variant ID: ${variant.id}`
      );
      return newCart;
    });
  }, []);

  // Handlers mapped to the QuantityControl buttons
  const handleAdd = useCallback(
    (product, variant) => {
      handleUpdateCart(variant, 1);
    },
    [handleUpdateCart]
  );

  const handleRemove = useCallback(
    (product, variant) => {
      handleUpdateCart(variant, -1);
    },
    [handleUpdateCart]
  );

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <GlobalStyles />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Offer Page Title */}
        <div className="text-center mb-12 pt-10 lg:pt-0">
          <h1 className="text-4xl sm:text-5xl text-gray-900 inline-block relative pb-3 font-heading">
            Deals of the Week
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1.5 w-32 bg-[#FE9D42] rounded-full"></span>
          </h1>
          <p className="mt-3 text-lg sm:text-xl text-[#FE9D42] font-body">
            Don't miss out on these limited-time savings!
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {mockOfferProducts.map((product) => {
            const singleVariant = product.variants[0];
            if (!singleVariant) return null;

            const quantity = getVariantQuantity(singleVariant?.id);

            const discount =
              singleVariant?.originalPrice &&
              singleVariant.originalPrice > singleVariant.price
                ? (
                    (1 -
                      singleVariant.price / singleVariant.originalPrice) *
                    100
                  ).toFixed(0)
                : 20;

            return (
              <div
                key={product.id}
                className="w-full bg-white border border-gray-200 rounded-xl shadow-lg flex flex-col hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
              >
                {/* Offer Tag */}
                <div className="absolute top-0 right-0 bg-[#FE9D42] text-white text-xs px-3 py-1 rounded-bl-lg z-10 shadow-lg transform translate-y-0 group-hover:translate-y-0 transition duration-300 font-highlight">
                  SAVE {discount}%
                </div>

                {/* Product Image/Link */}
                <a
                  href={`/product/${product.id}`}
                  className="w-full h-36 flex items-center justify-center p-4 relative bg-gray-100"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => (e.target.src = `/img1.png`)}
                  />
                </a>

                <div className="p-3 flex-grow flex flex-col">
                  <div className="flex-grow">
                    <h3 className="text-sm text-gray-800 leading-tight line-clamp-2 break-words min-h-[40px] font-heading">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 font-body">
                      Size: {singleVariant.size}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-2 border-t border-dashed border-gray-100">
                    {/* Price block */}
                    <div className="flex flex-col">
                      <p className="text-[#FE9D42] text-xl leading-none font-highlight">
                        {MOCK_CURRENCY_SYMBOL}
                        {singleVariant.price.toFixed(2)}
                      </p>
                      {singleVariant.originalPrice && (
                        <p className="text-gray-400 text-xs line-through font-body">
                          {MOCK_CURRENCY_SYMBOL}
                          {singleVariant.originalPrice.toFixed(2)}
                        </p>
                      )}
                    </div>

                    {/* Add/Quantity Control Button Logic */}
                    {quantity === 0 ? (
                      <button
                        onClick={() => handleAdd(product, singleVariant)}
                        className="border-2 cursor-pointer border-[#FE9D42] bg-[#FE9D42] text-white font-highlight py-1.5 px-3 rounded-lg hover:bg-[#E88B36] transition-colors text-sm shadow-md h-[35px] flex items-center justify-center"
                      >
                        ADD
                      </button>
                    ) : (
                      <QuantityControl
                        quantity={quantity}
                        onAdd={() => handleAdd(product, singleVariant)}
                        onRemove={() => handleRemove(product, singleVariant)}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default OffersPage;
