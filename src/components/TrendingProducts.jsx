import React, { useState, useRef, useEffect, useCallback } from "react";
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";

// --- A custom style tag to hide the scrollbar for horizontal scrolling ---
const GlobalStyles = () => (
    <style jsx global>{`
      .scrollbar-hide::-webkit-scrollbar { display: none; }
      .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
    `}</style>
);

// --- Mock Data (Replace with your actual data fetching/props) ---
// Note: This data structure ensures the modal has a 'variants' array to map over.
const mockProducts = [
    { id: 1, category: "dairy", image: "/img1.png", name: "Fresh Milk", volume: "500 ml", price: 35, deliveryTime: "8 MINS", variants: [{ id: "1a", size: "500 ml", price: 35.00, originalPrice: 40.0 }, { id: "1b", size: "1 L", price: 68.00, originalPrice: 75.00 }] },
    { id: 2, category: "fruits", image: "/img2.png", name: "Organic Banana", volume: "1 kg", price: 60, deliveryTime: "10 MINS", variants: [{ id: "2a", size: "500g", price: 35.00 }, { id: "2b", size: "1 kg", price: 60.00 }] },
    { id: 3, category: "vegetables", image: "/img3.png", name: "Farm Fresh Tomato", volume: "250g", price: 20, deliveryTime: "7 MINS", variants: [{ id: "3a", size: "250g", price: 20.00 }, { id: "3b", size: "1 kg", price: 75.00, originalPrice: 85.00 }] },
    { id: 4, category: "dairy", image: "/img4.png", name: "Plain Yogurt", volume: "400g", price: 85, deliveryTime: "9 MINS", variants: [{ id: "4a", size: "400g", price: 85.00 }] },
    { id: 5, category: "fruits", image: "/img5.png", name: "Red Apple", volume: "1 piece", price: 15, deliveryTime: "12 MINS", variants: [{ id: "5a", size: "1 piece", price: 15.00 }, { id: "5b", size: "1 kg (approx 6 pcs)", price: 80.00 }] },
];


// --- ProductOptionsModal Component ---
// Manages local quantity state and displays variants for a selected product.
const ProductOptionsModal = ({ product, onClose }) => {
    if (!product) return null;
    
    // NOTE: This modal currently manages its own temporary quantity state.
    // In a real application, you would integrate this with a global cart state 
    // using props like 'onAddToCart' and checking global cart quantities.
    const [quantities, setQuantities] = useState({});

    const handleIncreaseQuantity = (variantId) => {
        setQuantities(prev => ({ ...prev, [variantId]: (prev[variantId] || 0) + 1, }));
    };
    const handleDecreaseQuantity = (variantId) => {
        setQuantities(prev => {
            const newQuantities = { ...prev };
            if (newQuantities[variantId] > 1) { newQuantities[variantId] -= 1; }
            else { delete newQuantities[variantId]; }
            return newQuantities;
        });
    };
    
    return (
        <div onClick={onClose} className="fixed inset-0 bg-black/10 bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-lg shadow-xl w-full max-w-sm relative">
                <button onClick={onClose} className="absolute -top-3 -right-3 cursor-pointer bg-gray-800 text-white rounded-full p-1.5 z-10 hover:bg-gray-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="p-4 border-b"><h2 className="text-lg font-bold text-gray-800">{product.name}</h2></div>
                <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
                    {product.variants?.map((variant) => {
                        const quantity = quantities[variant.id] || 0;
                        return (
                            <div key={variant.id} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-md bg-gray-100" />
                                    <div>
                                        <p className="font-semibold text-sm">{variant.size}</p>
                                        <div className="flex items-baseline gap-2">
                                            <p className="text-gray-800 font-bold">₹{variant.price.toFixed(2)}</p>
                                            {variant.originalPrice && (<p className="text-gray-400 text-xs line-through">₹{variant.originalPrice.toFixed(2)}</p>)}
                                        </div>
                                    </div>
                                </div>
                                {quantity === 0 ? (
                                    <button onClick={() => handleIncreaseQuantity(variant.id)} className="border border-[#FF6B21] text-[#FF6B21] cursor-pointer font-bold hover:bg-[#FF6B21] hover:text-white transition-colors py-1 px-5 rounded-md text-sm">ADD</button>
                                ) : (
                                    <div className="flex items-center justify-around w-[100px] border border-[#FF6B21] rounded-md text-sm">
                                        <button onClick={() => handleDecreaseQuantity(variant.id)} className="px-3 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-l-md">-</button>
                                        <span className="font-bold text-gray-800">{quantity}</span>
                                        <button onClick={() => handleIncreaseQuantity(variant.id)} className="px-3 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-r-md">+</button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};


// 🌟 The Reusable Product Section Component
const ProductSection = ({ title, products = mockProducts }) => { // Default to mockProducts for standalone use
    const [selectedProduct, setSelectedProduct] = useState(null);
    const scrollContainerRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const handleOpenModal = (product) => setSelectedProduct(product);
    const handleCloseModal = () => setSelectedProduct(null);

    // Determines if scrolling is possible
    const checkScroll = useCallback(() => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setCanScrollLeft(scrollLeft > 0);
            // Check if there is still content to the right
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
        }
    }, []);

    // Set up scroll and resize listeners
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            checkScroll(); 
            container.addEventListener('scroll', checkScroll);
            window.addEventListener('resize', checkScroll);
            
            // Cleanup function
            return () => {
                container.removeEventListener('scroll', checkScroll);
                window.removeEventListener('resize', checkScroll);
            };
        }
    }, [checkScroll, products]); // Re-check scroll buttons when product list changes

    // Handles the scroll button click
    const handleScroll = (direction) => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    // Render a message if the products array is empty
    if (!products || products.length === 0) {
        return (
            <div className="container mx-auto text-center py-10 px-4">
                <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                <p className="text-gray-500 mt-2">No items are available in this section right now.</p>
            </div>
        );
    }

    return (
        <>
            <GlobalStyles />
            <section className="py-8">
                <div className="container mx-auto">
                    <div className="text-center mb-6 sm:mb-8">
                        {/* Uses the title prop */}
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">{title || "Product Section"}</h2>
                        <div className="w-16 sm:w-20 h-1 bg-[#FE881C] mx-auto mt-2"></div>
                    </div>

                    <div className="relative flex justify-center items-center">
                        {/* Left Scroll Button */}
                        {canScrollLeft && (
                            <button onClick={() => handleScroll('left')} className="absolute cursor-pointer left-2 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-all hidden sm:flex items-center justify-center">
                                <ChevronLeft className="w-6 h-6 text-gray-700" />
                            </button>
                        )}
                        
                        {/* Product List Container */}
                        <div
                            ref={scrollContainerRef}
                            // Grid for mobile, horizontal scroll for sm+
                            className="grid grid-cols-2 gap-3 px-4 sm:px-0 sm:flex sm:overflow-x-auto sm:snap-x sm:snap-mandatory sm:scroll-smooth scrollbar-hide"
                        >
                            {products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="w-full sm:w-48 sm:flex-shrink-0 sm:snap-start bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col hover:shadow-lg transition-all duration-300 relative group min-w-[160px]"
                                    >
                                        <button onClick={() => handleOpenModal(product)} className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-sm cursor-pointer transition-opacity">
                                            <ShoppingCart className="w-4 h-4 text-[#ff7b1f]" />
                                        </button>
                                        <a href={`/product/${product.id}`} className="w-full h-36 flex items-center justify-center p-4 relative">
                                            {/* Note: object-scale-down is usually better than object-scale-center for product images */}
                                            <img src={product.image} alt={product.name} className="max-h-40 max-w-full object-scale-down" />
                                        </a>
                                        <div className="p-3 flex-grow flex flex-col">
                                            <div className="flex-grow">
                                                <h3 className="text-sm font-bold text-gray-800 leading-tight">{product.name}</h3>
                                                <p className="text-xs text-gray-500 mt-1">{product.volume}</p>
                                            </div>
                                            <div className="flex justify-between items-center mt-3">
                                                <p className="text-base font-bold text-gray-900">₹{product.price}</p>
                                                <button
                                                    onClick={() => handleOpenModal(product)}
                                                    className="border-2 cursor-pointer border-[#FF6B21] bg-orange-50 text-[#FF6B21] font-bold py-1.5 px-5 rounded-lg hover:bg-[#FF6B21] hover:text-white transition-colors text-sm"
                                                >
                                                    ADD
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>

                        {/* Right Scroll Button */}
                        {canScrollRight && (
                            <button onClick={() => handleScroll('right')} className="absolute cursor-pointer right-2 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-all hidden sm:flex items-center justify-center">
                                <ChevronRight className="w-6 h-6 text-gray-700" />
                            </button>
                        )}
                    </div>
                </div>
            </section>
            <ProductOptionsModal product={selectedProduct} onClose={handleCloseModal} />
        </>
    );
};

export default ProductSection;