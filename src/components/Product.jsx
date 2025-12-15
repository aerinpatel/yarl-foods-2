import React, { useState, useRef, useEffect, useCallback, useContext } from "react";
import { ShoppingCart, ChevronLeft, ChevronRight, X } from "lucide-react";
import { collection, getDocs, query, where, limit } from "firebase/firestore";
import { db } from "../firebase";
import { Link } from "react-router-dom";
import { CurrencyContext } from "./CurrencyContext";

// Map currency code to symbol
const currencySymbolMap = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    CAD: "C$"
};

// Fetch conversion rate with 24-hour caching
const fetchConversionRate = async (from, to, country) => {
    // Cache valid for 24 hours: 86,400,000 milliseconds
    const CACHE_VALIDITY = 86400000;
    const cachedRate = JSON.parse(localStorage.getItem('currencyRateCache'));

    if (cachedRate && cachedRate.currency === to && (Date.now() - cachedRate.timestamp < CACHE_VALIDITY)) {
        return cachedRate.rate;
    }

    try {
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();
        const rate = data.rates[to] || 1;

        // Cache the new rate
        localStorage.setItem('currencyRateCache', JSON.stringify({
            currency: to,
            rate: rate,
            timestamp: Date.now()
        }));

        return rate;
    } catch (err) {
        console.error("Error fetching conversion rate:", err);
        return 1;
    }
};

const GlobalStyles = () => (
    <style jsx global>{`
    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  `}</style>
);

const ProductOptionsModal = ({ product, onClose, onAddToCart, onRemoveFromCart, cart, currencySymbol }) => {
    if (!product) return null;
    const getVariantQuantity = (variantId) => cart.find(item => item.variantId === variantId)?.quantity || 0;
    const handleAdd = (variant) => onAddToCart(product, variant);
    const handleRemove = (variant) => onRemoveFromCart(product, variant);

    return (
        <div onClick={onClose} className="fixed inset-0 bg-black/10 bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-lg shadow-xl w-full max-w-sm relative">
                <button onClick={onClose} className="absolute -top-3 -right-3 cursor-pointer bg-gray-800 text-white rounded-full p-1.5 z-10 hover:bg-gray-600"><X className="h-5 w-5" /></button>
                <div className="p-4 border-b"><h2 className="text-lg font-bold text-gray-800">{product.name}</h2></div>
                <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
                    {product.variants?.map((variant) => {
                        const quantity = getVariantQuantity(variant.id);
                        return (
                            <div key={variant.id} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-md bg-gray-100" />
                                    <div>
                                        <p className="font-semibold text-sm">{variant.size}</p>
                                        <div className="flex items-baseline gap-2">
                                            <p className="text-gray-800 font-bold">{currencySymbol}{variant.price.toFixed(2)}</p>
                                            {variant.originalPrice && <p className="text-gray-400 text-xs line-through">{currencySymbol}{variant.originalPrice.toFixed(2)}</p>}
                                        </div>
                                    </div>
                                </div>
                                {quantity === 0 ? <button onClick={() => handleAdd(variant)} className="border border-[#FF6B21] text-[#FF6B21] cursor-pointer font-bold hover:bg-[#FF6B21] hover:text-white transition-colors py-1 px-5 rounded-md text-sm">ADD</button> : <div className="flex items-center justify-around w-[100px] border border-[#FF6B21] rounded-md text-sm"><button onClick={() => handleRemove(variant)} className="px-3 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-l-md">-</button><span className="font-bold text-gray-800">{quantity}</span><button onClick={() => handleAdd(variant)} className="px-3 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-r-md">+</button></div>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const QuantityControl = ({ onAdd, onRemove, quantity }) => (
    <div className="flex items-center justify-around w-[105px] h-[35px] border-2 border-[#FF6B21] rounded-lg text-sm">
        <button onClick={onRemove} className="px-3 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-l-md h-full">-</button>
        <span className="font-bold text-gray-800">{quantity}</span>
        <button onClick={onAdd} className="px-3 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-r-md h-full">+</button>
    </div>
);

const ProductCardSkeleton = () => (
    <div className="snap-start bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col w-full sm:w-48 sm:flex-shrink-0">
        <div className="w-full h-36 bg-gray-200 animate-pulse rounded-t-lg"></div>
        <div className="p-3 flex-grow flex flex-col"><div className="flex-grow"><div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div><div className="h-3 bg-gray-200 rounded w-1/2 mt-2 animate-pulse"></div></div><div className="flex justify-between items-center mt-3"><div className="h-6 bg-gray-200 rounded w-1/4 animate-pulse"></div><div className="h-9 bg-gray-200 rounded-lg w-1/2 animate-pulse"></div></div></div>
    </div>
);

const Products = ({ category, title, onAddToCart, onRemoveFromCart, cart = [] }) => {
    // --- CURRENCY LOGIC ---
    const { currency: contextCurrency, country } = useContext(CurrencyContext);
    const [localCurrency, setLocalCurrency] = useState("INR");
    const currency = contextCurrency || localCurrency;
    const currencySymbol = currencySymbolMap[currency] || "₹";

    const [products, setProducts] = useState([]); // Raw data from Firestore
    const [convertedProducts, setConvertedProducts] = useState([]); // Products with converted prices
    const [conversionRate, setConversionRate] = useState(1);
    // --- END CURRENCY LOGIC ---

    const [selectedProduct, setSelectedProduct] = useState(null);
    const scrollContainerRef = useRef(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const transformProductData = (p) => {
        const raw = {
            ...p,
            name: p.title || p.description,
            image: p.image || p.gallery?.[0] || "/placeholder.png",
            variants: p.weightPrices?.map((wp) => ({
                id: `${p.id}-${wp.weight}`,
                size: wp.weight,
                // Store raw INR prices
                price: parseFloat(wp.salePrice) || parseFloat(wp.price),
                originalPrice: wp.salePrice ? parseFloat(wp.price) : null
            })) || []
        };
        return raw;
    };

    // Auto detect user currency based on browser
    useEffect(() => {
        if (!contextCurrency) {
            const userLocale = navigator.language || navigator.userLanguage;
            if (userLocale.startsWith("en-US")) setLocalCurrency("USD");
            else if (userLocale.startsWith("en-GB")) setLocalCurrency("GBP");
            else if (userLocale.startsWith("de") || userLocale.startsWith("fr")) setLocalCurrency("EUR");
            else setLocalCurrency("INR");
        }
    }, [contextCurrency]);


    // Fetch conversion rate
    useEffect(() => {
        const convertPrices = async () => {
            if (currency === "INR") {
                setConversionRate(1);
            } else {
                const rate = await fetchConversionRate("INR", currency, country);
                setConversionRate(rate);
            }
        };
        convertPrices();
    }, [currency, country]);

    // Convert product prices when raw products or rate change
    useEffect(() => {
        if (products.length === 0) {
            setConvertedProducts([]);
            return;
        }

        const updated = products.map((product) => {
            const convertedVariants = (product.variants || []).map((variant) => ({
                ...variant,
                // Apply conversion rate
                price: +(variant.price * conversionRate).toFixed(2),
                originalPrice: variant.originalPrice
                    ? +(variant.originalPrice * conversionRate).toFixed(2)
                    : null,
            }));

            return {
                ...product,
                variants: convertedVariants,
                // Ensure price conversion happens for the display price
                price: convertedVariants[0]?.price || 0,
                oldPrice: convertedVariants[0]?.originalPrice || null,
            };
        });

        setConvertedProducts(updated);
    }, [products, conversionRate]);

    // 🚀 OPTIMIZATION: Initial data fetch with LocalStorage Caching
    // useEffect(() => {
    //     const fetchProducts = async () => {
    //         if (!category) {
    //             setIsLoading(false);
    //             setError("Category not provided.");
    //             return;
    //         }

    //         const cacheKey = `products_v1_${category}`; // Use a versioned key for cache busting
    //         const cachedData = localStorage.getItem(cacheKey);
    //         const CACHE_VALIDITY = 3600000; // 1 hour validity

    //         // --- 1. Check Cache First ---
    //         if (cachedData) {
    //             try {
    //                 const { data, timestamp } = JSON.parse(cachedData);

    //                 if (Date.now() - timestamp < CACHE_VALIDITY) {
    //                     setProducts(data.map(transformProductData));
    //                     setIsLoading(false); // Stop loading immediately from cache
    //                     // Optionally: Return here if you don't want to refresh in background
    //                     return;
    //                 }
    //             } catch (e) {
    //                 console.warn("Cache parse error, performing full Firebase fetch.");
    //                 localStorage.removeItem(cacheKey); // Clear bad cache
    //             }
    //         }

    //         // --- 2. Firebase Fetch (Runs if no cache or cache is expired/stale) ---
    //         setIsLoading(true);
    //         setError(null);
    //         try {
    //             // CHANGED: Added 'limit(15)' to the Firebase query
    //             const q = query(collection(db, "yralfoods"), where("category_id", "==", category), limit(15));
    //             const list = (await getDocs(q)).docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    //             // 3. Cache the raw data and timestamp
    //             localStorage.setItem(cacheKey, JSON.stringify({
    //                 data: list,
    //                 timestamp: Date.now()
    //             }));

    //             // Set the raw product data
    //             setProducts(list.map(transformProductData)); 
    //         } catch (err) {
    //             console.error(`Error fetching ${category}:`, err);
    //             setError("Failed to load products.");
    //         } finally { 
    //             setIsLoading(false); 
    //         }
    //     };
    //     fetchProducts();
    // }, [category]);

    // 🚀 OPTIMIZATION: Initial data fetch with Stale-While-Revalidate Caching
    useEffect(() => {
        const fetchProducts = async () => {
            if (!category) {
                setIsLoading(false);
                setError("Category not provided.");
                return;
            }

            const cacheKey = `products_v1_${category}`;
            const cachedData = localStorage.getItem(cacheKey);
            const CACHE_VALIDITY = 3600000; // 1 hour

            let isCacheStale = true;

            // --- 1. Check Cache ---
            if (cachedData) {
                try {
                    const { data, timestamp } = JSON.parse(cachedData);

                    // Show cached data immediately, regardless of staleness
                    setProducts(data.map(transformProductData));
                    setIsLoading(false); // Stop loading!

                    if (Date.now() - timestamp < CACHE_VALIDITY) {
                        isCacheStale = false; // Cache is still fresh
                    }

                } catch (e) {
                    console.warn("Cache parse error.");
                    localStorage.removeItem(cacheKey);
                    setIsLoading(true); // No valid data, so show loader
                }
            } else {
                // No cache at all, show loader
                setIsLoading(true);
            }

            // --- 2. Fetch from Firebase (ONLY if cache is stale or missing) ---
            if (isCacheStale) {
                setError(null);
                try {
                    const q = query(collection(db, "yralfoods"), where("category_id", "==", category), limit(15));
                    const list = (await getDocs(q)).docs.map((doc) => ({ id: doc.id, ...doc.data() }));

                    // 3. Cache the new data
                    localStorage.setItem(cacheKey, JSON.stringify({
                        data: list,
                        timestamp: Date.now()
                    }));

                    // Set the new product data
                    setProducts(list.map(transformProductData));
                } catch (err) {
                    console.error(`Error fetching ${category}:`, err);
                    if (!cachedData) { // Only show error if we had nothing to show
                        setError("Failed to load products.");
                    }
                } finally {
                    setIsLoading(false); // Hide loader in all cases
                }
            }
        };

        fetchProducts();
    }, [category]);

    const handleOpenModal = (product) => setSelectedProduct(product);
    const handleCloseModal = () => setSelectedProduct(null);
    const getVariantQuantity = (variantId) => cart.find(item => item.variantId === variantId)?.quantity || 0;

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const checkScroll = useCallback(() => {
        const el = scrollContainerRef.current;
        if (el) { setCanScrollLeft(el.scrollLeft > 0); setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1); }
    }, []);
    useEffect(() => {
        const el = scrollContainerRef.current;
        if (el) { el.addEventListener("scroll", checkScroll); window.addEventListener("resize", checkScroll); checkScroll(); return () => { el.removeEventListener("scroll", checkScroll); window.removeEventListener("resize", checkScroll); }; }
    }, [products, checkScroll]);
    const handleScroll = (dir) => { if (scrollContainerRef.current) { scrollContainerRef.current.scrollBy({ left: dir === "left" ? -scrollContainerRef.current.clientWidth * 0.8 : scrollContainerRef.current.clientWidth * 0.8, behavior: "smooth" }); } };

    // Auto-scroll logic 
    useEffect(() => {
        const scrollInterval = setInterval(() => {
            const el = scrollContainerRef.current;
            if (el) {
                const isAtEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 50;

                if (isAtEnd) {
                    el.scrollTo({ left: 0, behavior: "smooth" });
                } else {
                    el.scrollBy({ left: 200, behavior: "smooth" });
                }
            }
        }, 4000); // 4 seconds interval

        return () => clearInterval(scrollInterval);
    }, []);

    return (
        <>
            <GlobalStyles />
            <section>
                <div className="container sm:px-4 lg:px-7">
                    <div className="text-center mb-6 sm:mb-8"><h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 font-[Poppins]">
                        {title}
                    </h2>
                        <div className="w-16 sm:w-20 h-1 bg-[#fda960] mx-auto mt-2"></div></div>
                    <div className="relative">
                        {canScrollLeft && <button onClick={() => handleScroll("left")} className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 hidden sm:flex items-center justify-center -translate-x-4"><ChevronLeft className="w-6 h-6 text-gray-700" /></button>}

                        <div ref={scrollContainerRef} className="grid grid-cols-2 gap-3 sm:flex sm:overflow-x-auto sm:snap-x sm:snap-mandatory sm:scroll-smooth scrollbar-hide min-h-[300px]">
                            {isLoading ? Array.from({ length: 5 }).map((_, i) => <ProductCardSkeleton key={i} />)
                                : error ? <div className="w-full text-center py-10 text-red-500">{error}</div>
                                    : convertedProducts.length === 0 ? <div className="w-full text-center py-10 text-gray-500">No products found in this category.</div>
                                        : convertedProducts.map((product) => {
                                            const displayData = product;
                                            const isMultiVariant = displayData.variants.length > 1;
                                            const singleVariant = isMultiVariant ? null : displayData.variants[0];
                                            const quantity = getVariantQuantity(singleVariant?.id);
                                            return (
                                                <div key={product.id} className="w-full sm:w-48 h-64 sm:flex-shrink-0 snap-start bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col hover:shadow-lg transition-all duration-300 relative group">
                                                    {/* <button onClick={() => handleOpenModal(product)} className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-sm cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"><ShoppingCart className="w-4 h-4 text-[#ff7b1f]" /></button> */}
                                                    <Link to={`/product/${product.id}`} className="w-full h-36 flex items-center justify-center p-4 relative">
                                                        <img
                                                            src={displayData.image}
                                                            alt={displayData.name}
                                                            className="max-w-full max-h-full object-contain"
                                                            // 💡 FIX: Added native image lazy loading
                                                            loading="lazy"
                                                        />
                                                    </Link>
                                                    <div className="p-3 flex-grow flex flex-col">
                                                        <div className="flex-grow">
                                                            <h3 className="text-sm font-bold text-gray-800 leading-tight line-clamp-1 break-words font-[Inter]">
                                                                {displayData.name}
                                                            </h3>

                                                            <p className="text-xs text-gray-500 mt-1 font-[Manrope] font-semibold">
                                                                {displayData.variants[0]?.size}
                                                            </p>

                                                        </div>
                                                        <div className="flex justify-between items-center mt-3">
                                                            <p className="text-base font-semibold text-gray-900 font-[Manrope]">
                                                                {currencySymbol}{displayData.variants[0]?.price.toFixed(2)}
                                                            </p>

                                                            {isMultiVariant ?
                                                                <button onClick={() => handleOpenModal(product)}
                                                                    className="border-2 cursor-pointer border-[#fe9d42] bg-orange-50 text-[#fe9d42] font-bold py-1.5 px-5 rounded-lg hover:bg-[#fda960] hover:text-white transition-colors text-sm">
                                                                    ADD
                                                                </button>
                                                                : quantity === 0 ?
                                                                    <button onClick={() => onAddToCart(product, singleVariant)}
                                                                        className="border-2 cursor-pointer border-[#fe9d42] bg-orange-50 text-[#fe9d42] font-bold py-1.5 px-5 rounded-lg hover:bg-[#fda960] hover:text-white transition-colors text-sm">
                                                                        ADD
                                                                    </button>
                                                                    : <QuantityControl quantity={quantity} onAdd={() => onAddToCart(product, singleVariant)} onRemove={() => onRemoveFromCart(product, singleVariant)} />}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                        </div>
                        {canScrollRight && <button onClick={() => handleScroll("right")} className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 hidden sm:flex items-center justify-center translate-x-4"><ChevronRight className="w-6 h-6 text-gray-700" /></button>}
                    </div>
                </div>
            </section>
            <ProductOptionsModal product={selectedProduct} onClose={handleCloseModal} onAddToCart={onAddToCart} onRemoveFromCart={onRemoveFromCart} cart={cart} currencySymbol={currencySymbol} />
        </>
    );
};

export default Products;