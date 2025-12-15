import React, { useState, useRef, useEffect, useCallback } from "react";
import { ShoppingCart, Clock, ChevronLeft, ChevronRight } from "lucide-react";

// --- A custom style tag to hide the scrollbar ---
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


const productsData = [
    { id: 1, category: "fruits", image: "/img1.png", name: "Fresh Milk", volume: "500 ml", price: 35, deliveryTime: "8 MINS", variants: [{ id: "1a", size: "500 ml", price: 35.00, originalPrice: 40.0 }, { id: "1b", size: "1 L", price: 68.00, originalPrice: 75.00 }] },
    { id: 2, category: "fruits", image: "/img2.png", name: "Yogurt (Dahi)", volume: "400 g", price: 42, deliveryTime: "8 MINS", variants: [{ id: "2a", size: "400 g", price: 42.0, originalPrice: 45.0 }] },
    { id: 3, category: "fruits", image: "/img3.png", name: "Idli & Dosa Batter", volume: "1 kg", price: 91, deliveryTime: "12 MINS", variants: [{ id: "3a", size: "1 kg", price: 91.0, originalPrice: 95.0 }] },
    { id: 4, category: "fruits", image: "/img4.png", name: "White Bread", volume: "400 g", price: 40, deliveryTime: "8 MINS", variants: [{ id: "4a", size: "400 g", price: 40.0 }] },
    { id: 5, category: "fruits", image: "/img5.png", name: "Pasteurised Butter", volume: "100 g", price: 57, deliveryTime: "8 MINS", variants: [{ id: "5a", size: "100 g", price: 57.0 }, { id: "5b", size: "500 g", price: 275.0, originalPrice: 285.0 }] },
    { id: 6, category: "fruits", image: "/img4.png", name: "Classic Curd", volume: "400 g", price: 36, deliveryTime: "9 MINS", variants: [{ id: "6a", size: "400g", price: 36.0, originalPrice: 40.0 }] },
    { id: 7, category: "fruits", image: "/img2.png", name: "Mustard Oil", volume: "1 L", price: 159, deliveryTime: "15 MINS", variants: [{ id: "7a", size: "1 L", price: 159.0, originalPrice: 170.0 }] },
    { id: 8, category: "fruits", image: "/img1.png", name: "Wheat Flour (Atta)", volume: "5 kg", price: 258, deliveryTime: "15 MINS", variants: [{ id: "8a", size: "5 kg", price: 258.0, originalPrice: 270.0 }] },
    { id: 9, category: "fruits", image: "/img3.png", name: "Iodized Salt", volume: "1 kg", price: 28, deliveryTime: "8 MINS", variants: [{ id: "9a", size: "1 kg", price: 28.0 }] }
];

const ProductOptionsModal = ({ product, onClose }) => {
    if (!product) return null;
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
                    {product.variants.map((variant) => {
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


const SpecialProducts = () => {
    const [activeTab] = useState("fruits");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const scrollContainerRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const filteredProducts = productsData.filter((product) => product.category === activeTab);
    const handleOpenModal = (product) => setSelectedProduct(product);
    const handleCloseModal = () => setSelectedProduct(null);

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
            container.addEventListener('scroll', checkScroll);
            window.addEventListener('resize', checkScroll);
            return () => {
                container.removeEventListener('scroll', checkScroll);
                window.removeEventListener('resize', checkScroll);
            };
        }
    }, [checkScroll, filteredProducts]);

    const handleScroll = (direction) => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <>
            <GlobalStyles />
            <section className="">
                {/* CHANGED: Removed horizontal padding (px-2, sm:px-4, lg:px-8) */}
                <div className="container mx-auto max-w">
                    <div className="text-center mb-6 sm:mb-8">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">Trending Products</h2>
                        <div className="w-16 sm:w-20 h-1 bg-[#FE881C] mx-auto mt-2"></div>
                    </div>

                    <div className="relative flex justify-center items-center">
                        {canScrollLeft && (
                            // CHANGED: Removed -translate-x-4 and changed left-0 to left-2
                            <button onClick={() => handleScroll('left')} className="absolute cursor-pointer left-2 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-all hidden sm:flex items-center justify-center">
                                <ChevronLeft className="w-6 h-6 text-gray-700" />
                            </button>
                        )}
                        
                        <div
                            ref={scrollContainerRef}
                            // CHANGED: Added px-4 to this container for mobile spacing
                            className="grid grid-cols-2 gap-3  sm:px-0 sm:flex sm:overflow-x-auto sm:snap-x sm:snap-mandatory sm:scroll-smooth scrollbar-hide"
                        >
                            {filteredProducts.map((product) => (
                                 <div
                                    key={product.id}
                                    className="w-full sm:w-48 sm:flex-shrink-0 sm:snap-start bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col hover:shadow-lg transition-all duration-300 relative group min-w-[160px]"
                                >
                                    <button className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-sm cursor-pointer transition-opacity">
                                        <ShoppingCart className="w-4 h-4 text-[#ff7b1f]" />
                                    </button>
                                    <a href="/product-details" className="w-full h-36 flex items-center justify-center p-4 relative">
                                        <img src={product.image} alt={product.name} className=" h-40 w-60 object-scale-center" />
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

                        {canScrollRight && (
                            // CHANGED: Removed translate-x-4 and changed right-0 to right-2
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

export default SpecialProducts;