import React, { useEffect, useState, useContext } from "react"; 
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Truck, HelpCircle } from "lucide-react";
import { doc, setDoc, getDoc, collection, getDocs, query, where, limit, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import Product3 from "../components/Product3";
import Product4 from "../components/Product4";
import { CurrencyContext } from "../components/CurrencyContext";

// Map currency code to symbol
const currencySymbolMap = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    CAD: "C$"
};

// Fetch conversion rate with 24-hour caching (Outside component for cleaner logic)
const fetchConversionRate = async (from, to) => {
    // Cache valid for 24 hours: 86,400,000 milliseconds
    const CACHE_VALIDITY = 86400000;
    const cacheKey = 'currencyRateCache';
    const cachedRate = JSON.parse(localStorage.getItem(cacheKey));

    if (cachedRate && cachedRate.currency === to && (Date.now() - cachedRate.timestamp < CACHE_VALIDITY)) {
        return cachedRate.rate;
    }

    try {
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();
        const rate = data.rates[to] || 1;

        // Cache the new rate
        localStorage.setItem(cacheKey, JSON.stringify({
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

const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // ---------------------------------------------------------------------------------
    // 🔥 FIX 1: Safely retrieve and parse the clean userId from localStorage
    const userIdStorage = localStorage.getItem("userId");
    const storedUser = userIdStorage ? JSON.parse(userIdStorage) : {};
    const userId = storedUser.phone || storedUser.uid; // Use the clean ID for Firestore calls
    // ---------------------------------------------------------------------------------

    // Currency State and Context
    const { currency: contextCurrency, refreshCart } = useContext(CurrencyContext); 
    
    const [localCurrency, setLocalCurrency] = useState("INR");
    const currency = contextCurrency || localCurrency;
    const [conversionRate, setConversionRate] = useState(1);
    const currencySymbol = currencySymbolMap[currency] || "₹";

    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [firestoreProduct, setFirestoreProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [topProducts, setTopProducts] = useState([]);
    const [showMoreDetails, setShowMoreDetails] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    // Auto detect user currency
    useEffect(() => {
        if (!contextCurrency) {
            const userLocale = navigator.language || navigator.userLanguage;
            if (userLocale.startsWith("en-US")) setLocalCurrency("USD");
            else if (userLocale.startsWith("en-GB")) setLocalCurrency("GBP");
            else if (userLocale.startsWith("de") || userLocale.startsWith("fr")) setLocalCurrency("EUR");
            else setLocalCurrency("INR");
        }
    }, [contextCurrency]);

    // Fetch and cache conversion rate
    useEffect(() => {
        const convertPrices = async () => {
            if (currency === "INR") {
                setConversionRate(1);
            } else {
                const rate = await fetchConversionRate("INR", currency);
                setConversionRate(rate);
            }
        };
        convertPrices();
    }, [currency]);

    const addToCart = async (product, option) => {
        if (!product || !option) return;
        
        // Use the base price (INR) for cart storage/logic
        const cartItemData = {
            productId: product.id,
            title: product.title,
            name: product.title,
            image: product.image || product.gallery?.[0] || "",
            price: option.price, // Base price in INR
            salePrice: option.salePrice || null,
            unit: option.unit,
            weight: option.unit,
            quantity: 1,
            discount: option.discount || "",
        };

        const cartId = `${product.id}-${option.unit}`;
        
        // Guest User: Use Local Storage
        if (!userId) {
            const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
            const existingItemIndex = guestCart.findIndex(item => item.id === cartId);

            if (existingItemIndex > -1) {
                guestCart[existingItemIndex].quantity += 1;
            } else {
                guestCart.push({ ...cartItemData, id: cartId });
            }
            localStorage.setItem("guestCart", JSON.stringify(guestCart));
            
            if (refreshCart) refreshCart();
            window.location.reload(); 
            return;
        }

        // Logged-in User: Use Firestore (uses the clean userId)
        try {
            const cartRef = doc(db, "users", userId, "cart", cartId);
            const cartDoc = await getDoc(cartRef);

            if (cartDoc.exists()) {
                await updateDoc(cartRef, {
                    quantity: cartDoc.data().quantity + 1
                });
            } else {
                await setDoc(cartRef, { ...cartItemData, id: cartId });
            }
            if (refreshCart) refreshCart();
            window.location.reload();  
        } catch (error) {
            console.error("Error adding to cart:", error);
        }
    };

    // 🚀 SWR CACHING: Fetch main product by ID
    useEffect(() => {
        const CACHE_VALIDITY = 3600000; // 1 hour validity

        const fetchProductById = async () => {
            if (!id) return;

            const cacheKey = `product_${id}_v1`;
            const cachedData = localStorage.getItem(cacheKey);
            let isCacheStale = true;

            // 1. Check Cache & Serve Immediately (Stale)
            if (cachedData) {
                try {
                    const { data, timestamp } = JSON.parse(cachedData);
                    setFirestoreProduct(data);
                    
                    if (Date.now() - timestamp < CACHE_VALIDITY) {
                        isCacheStale = false; // Cache is fresh, skip revalidation
                        return; // Exit here for speed if cache is fresh
                    }
                } catch (e) {
                    console.warn("Product cache parse error. Revalidating.");
                    localStorage.removeItem(cacheKey);
                }
            }
            
            // 2. Firebase Fetch (Revalidate) if stale or missing
            if (isCacheStale) {
                try {
                    const docRef = doc(db, "yralfoods", id);
                    const docSnap = await getDoc(docRef);

                    if (docSnap.exists()) {
                        const productData = { id: docSnap.id, ...docSnap.data() };
                        setFirestoreProduct(productData);

                        // 3. Cache the new data
                        localStorage.setItem(cacheKey, JSON.stringify({
                            data: productData,
                            timestamp: Date.now()
                        }));
                    } else if (!cachedData) { // Only log missing if no cache was available
                        console.log("No such product!");
                    }
                } catch (error) {
                    console.error("Error fetching product:", error);
                }
            }
        };
        
        fetchProductById();
    }, [id]);

    // Set default weight option
    useEffect(() => {
        if (firestoreProduct?.weightPrices?.length > 0) {
            const formattedOptions = firestoreProduct.weightPrices.map((item, idx) => ({
                id: idx + 1,
                unit: item.weight, // This is the label, e.g. "100g"
                price: parseFloat(item.price) || 0,
                salePrice: item.salePrice ? parseFloat(item.salePrice) : null,
                discount: item.discount || "",
            }));
            setSelectedOption(formattedOptions[0]);
        }
    }, [firestoreProduct]);

    // 🚀 SWR CACHING: Fetch related products dynamically
    useEffect(() => {
        const CACHE_VALIDITY = 3600000; // 1 hour validity
        const cacheKey = `related_products_${firestoreProduct?.category_id}_${firestoreProduct?.subcategory_id}`;

        const fetchRelatedProducts = async () => {
            if (!firestoreProduct) return;
            
            const cachedData = localStorage.getItem(cacheKey);
            let isCacheStale = true;

            // 1. Check Cache & Serve Immediately (Stale)
            if (cachedData) {
                try {
                    const { data, timestamp } = JSON.parse(cachedData);
                    const shuffled = data.sort(() => 0.5 - Math.random());
                    setRelatedProducts(shuffled);
                    
                    if (Date.now() - timestamp < CACHE_VALIDITY) {
                        isCacheStale = false; 
                    }
                } catch (e) {
                    localStorage.removeItem(cacheKey);
                }
            }

            // 2. Firebase Fetch (Revalidate) if stale or missing
            if (isCacheStale) {
                try {
                    const relatedQuery = query(
                        collection(db, "yralfoods"),
                        where("category_id", "==", firestoreProduct.category_id),
                        where("subcategory_id", "==", firestoreProduct.subcategory_id),
                        limit(10)
                    );

                    const querySnapshot = await getDocs(relatedQuery);
                    let related = querySnapshot.docs
                        .map((doc) => ({ id: doc.id, ...doc.data() }))
                        .filter((prod) => prod.id !== id);

                    // Cache the raw (non-shuffled) data
                    localStorage.setItem(cacheKey, JSON.stringify({
                        data: related,
                        timestamp: Date.now()
                    }));
                    
                    // Shuffle the fetched data for display
                    related = related.sort(() => 0.5 - Math.random());
                    setRelatedProducts(related);
                } catch (error) {
                    console.error("Error fetching related products:", error);
                }
            }
        };

        fetchRelatedProducts();
    }, [firestoreProduct, id]);

    // 🚀 SWR CACHING: Fetch Top 10 products in this category
    useEffect(() => {
        const CACHE_VALIDITY = 3600000; // 1 hour validity
        const cacheKey = `top_products_${firestoreProduct?.category_id}`;

        const fetchTopProducts = async () => {
            if (!firestoreProduct) return;
            
            const cachedData = localStorage.getItem(cacheKey);
            let isCacheStale = true;

            // 1. Check Cache & Serve Immediately (Stale)
            if (cachedData) {
                try {
                    const { data, timestamp } = JSON.parse(cachedData);
                    setTopProducts(data);
                    
                    if (Date.now() - timestamp < CACHE_VALIDITY) {
                        isCacheStale = false; 
                    }
                } catch (e) {
                    localStorage.removeItem(cacheKey);
                }
            }

            // 2. Firebase Fetch (Revalidate) if stale or missing
            if (isCacheStale) {
                try {
                    const topQuery = query(
                        collection(db, "yralfoods"),
                        where("category_id", "==", firestoreProduct.category_id),
                        where("limit_id", "==", firestoreProduct.category_id),
                        limit(10)
                    );

                    const querySnapshot = await getDocs(topQuery);
                    const top = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
                    
                    setTopProducts(top);

                    // 3. Cache the new data
                    localStorage.setItem(cacheKey, JSON.stringify({
                        data: top,
                        timestamp: Date.now()
                    }));
                } catch (error) {
                    console.error("Error fetching top products:", error);
                }
            }
        };

        fetchTopProducts();
    }, [firestoreProduct]);

    // Image gallery logic
    const productImages = firestoreProduct?.gallery?.length > 0 ? firestoreProduct.gallery : [firestoreProduct?.image || ""];
    
    // Loading State
    if (!firestoreProduct || !selectedOption) {
        return (
            <div className="flex justify-center items-center py-24 font-[inter]">
                <p className="text-gray-600 text-lg">Loading product details...</p>
            </div>
        );
    }

    return (
        <>
            {/* Main Product Section */}
            <div className="max-w-7xl mx-auto p-6 bg-white border-b border-gray-100 font-[inter]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-start">
                    {/* Image Gallery */}
                    <div className="space-y-4 col-span-1">
                        <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                            <img
                                src={productImages[selectedImageIndex]}
                                alt={firestoreProduct?.title || "Product Image"}
                                className="w-full h-[500px] object-cover"
                            />
                            <button
                                onClick={() => setSelectedImageIndex(Math.max(0, selectedImageIndex - 1))}
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all cursor-pointer"
                                disabled={selectedImageIndex === 0}
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setSelectedImageIndex(Math.min(productImages.length - 1, selectedImageIndex + 1))}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all cursor-pointer"
                                disabled={selectedImageIndex === productImages.length - 1}
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Thumbnails */}
                        <div className="flex space-x-2 overflow-x-auto py-2">
                            {productImages.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImageIndex(index)}
                                    className={`relative rounded-lg overflow-hidden bg-gray-100 h-24 w-24 flex-shrink-0 cursor-pointer transition-all ${
                                        selectedImageIndex === index ? "border-2 border-[#fe9d42]" : "border-2 border-transparent"
                                    }`}
                                >
                                    <img src={image} alt={`Product view ${index + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>

                        {/* Highlights */}
                        <div className="pt-6 border-t mt-4">
                            <h3 className="font-[poppins] font-semibold text-lg mb-2">Product Highlights</h3>
                            <p className="text-gray-700">
                                {firestoreProduct?.shortDescription || "No description"}
                            </p>

                            {showMoreDetails && (
                                <div className="text-gray-600 text-sm mt-2">
                                    {typeof firestoreProduct?.description === "string" ? (
                                        <p>{firestoreProduct.description}</p>
                                    ) : (
                                        <ul className="list-disc list-inside space-y-1">
                                            {firestoreProduct?.description || "No description"}
                                        </ul>
                                    )}
                                </div>
                            )}
                            <button
                                onClick={() => setShowMoreDetails(!showMoreDetails)}
                                className="text-[#fe9d42] font-[manrope] font-semibold text-sm mt-3 hover:underline"
                            >
                                {showMoreDetails ? "View less details" : "View more details"}
                            </button>
                        </div>
                    </div>

                    {/* Product Info + Actions */}
                    <div className="space-y-3 col-span-1 lg:sticky lg:top-24 h-fit">
                        <div>
                            <div className="text-base text-gray-600 mb-2 font-[manrope] font-semibold">
                                Selling fast! 4 people have this in their carts.
                            </div>
                            <h1 className="text-3xl font-[poppins] font-semibold text-gray-900 mb-2">
                                {firestoreProduct?.title || "Loading..."}
                            </h1>
                            <div className="flex gap-6 text-base border-b border-t border-dashed border-gray-200 py-2">
                                <button className="flex items-center gap-2 text-gray-400 font-[manrope] font-semibold">
                                    <Truck className="w-4 h-4" />
                                    Delivery & Return
                                </button>
                                <button className="flex items-center gap-2 text-gray-400 font-[manrope] font-semibold">
                                    <HelpCircle className="w-4 h-4" />
                                    Ask a Question
                                </button>
                            </div>

                            {/* Weight/Unit Selector */}
                            {firestoreProduct?.weightPrices?.length > 0 && (
                                <div className="mb-4 mt-4">
                                    <label className="block text-md font-[poppins] font-semibold text-gray-800 mb-3">
                                        Select Unit
                                    </label>
                                    <div className="flex items-center gap-4 flex-wrap">
                                        {firestoreProduct.weightPrices.map((item, idx) => {
                                            const option = {
                                                id: idx + 1,
                                                unit: item.weight,
                                                price: parseFloat(item.price) || 0,
                                                salePrice: item.salePrice ? parseFloat(item.salePrice) : null,
                                                discount: item.discount || "",
                                            };

                                            // Apply currency conversion for display only
                                            const displayPrice = (option.price * conversionRate).toFixed(2);
                                            const displaySalePrice = option.salePrice ? (option.salePrice * conversionRate).toFixed(2) : null;

                                            const isSelected = selectedOption?.id === option.id;

                                            return (
                                                <button
                                                    key={option.id}
                                                    onClick={() => setSelectedOption(option)}
                                                    className={`relative flex flex-col items-center justify-center gap-1 p-3 border-2 rounded-lg transition-all ${
                                                        isSelected ? "border-[#fe9d42] bg-orange-50" : "border-[#fe9d42] bg-white"
                                                    }`}
                                                >
                                                    <span
                                                        className={`text-md font-[manrope] font-semibold ${
                                                            isSelected ? "text-gray-800" : "text-gray-600"
                                                        }`}
                                                    >
                                                        {option.unit}
                                                    </span>
                                                    
                                                    {/* Discount badge */}
                                                    {option.discount && (
                                                        <span className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded font-[manrope] font-semibold">
                                                            {option.discount}% OFF
                                                        </span>
                                                    )}

                                                    {/* Option price (converted) as a small highlight */}
                                                    <span className="text-xs text-gray-600 font-[manrope] font-semibold mt-1">
                                                        {displaySalePrice
                                                            ? `${currencySymbol}${displaySalePrice}`
                                                            : `${currencySymbol}${displayPrice}`}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Price + Add to Cart */}
                        {selectedOption && (
                            <div className="flex justify-between items-center border-t pt-6">
                                <div>
                                    {/* Display converted prices for the selected option */}
                                    {selectedOption.salePrice ? (
                                        <div className="flex items-baseline gap-2">
                                            <p className="text-2xl text-gray-900 font-[manrope] font-semibold">
                                                {currencySymbol}{(selectedOption.salePrice * conversionRate).toFixed(2)}
                                            </p>
                                            <p className="text-lg text-gray-400 line-through font-[manrope] font-semibold">
                                                {currencySymbol}{(selectedOption.price * conversionRate).toFixed(2)}
                                            </p>
                                        </div>
                                    ) : (
                                        <p className="text-2xl text-gray-900 font-[manrope] font-semibold">
                                            {currencySymbol}{(selectedOption.price * conversionRate).toFixed(2)}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-500 font-[inter]">
                                        (Inclusive of all taxes)
                                    </p>
                                </div>
                                
                                <div className="w-1/2 flex justify-center">
                                    <button
                                        onClick={() => addToCart(firestoreProduct, selectedOption)}
                                        className="bg-[#fe9d42] text-white py-1 px-2 rounded-lg font-[manrope] font-semibold text-lg hover:bg-[#fda960] transition-colors disabled:bg-gray-400 w-full"
                                        disabled={!firestoreProduct}
                                    >
                                        Add to cart
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Related Products */}
            <div className="w-full max-w-7xl mx-auto p-6 font-[inter]">
                <h2 className="text-2xl font-[poppins] font-semibold mb-2">
                    Similar products
                </h2>
                <Product3 products={relatedProducts} title="Similar Products" onAddToCart={addToCart} />
            </div>

            {/* Top 10 Products in this category */}
            <div className="w-full max-w-7xl mx-auto p-6 font-[inter]">
                <h2 className="text-2xl font-[poppins] font-semibold mb-2">
                    Top 10 Products in this category
                </h2>
                <Product4 products={topProducts} title="Top 10 Products in this category" onAddToCart={addToCart} />
            </div>
        </>
    );
};

export default ProductDetailsPage;
