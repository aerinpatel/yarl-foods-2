import React, { useState, useEffect, useCallback, useContext } from "react";
import { useSearchParams, Link } from "react-router-dom"; // 🔥 IMPORT 'Link' HERE
import { ShoppingCart, X, Plus, Minus } from "lucide-react";
// Firebase imports
import { db } from "../firebase";
import {
    collection,
    getDocs,
    doc,
    setDoc,
    deleteDoc,
    getDoc,
} from "firebase/firestore";

// --- DUMMY CURRENCY MAP (To avoid context error) ---
const currencySymbolMap = { INR: "₹", USD: "$", EUR: "€" };
const currency = "INR"; // Defaulting currency for price display

const getCartItemId = (productId, variant) => {

    const displayWeight = variant.weight || "Standard";
    return `${productId}_${displayWeight.replace(/\s/g, "")}`;
};

// ... ProductOptionsModal component remains the same ...
const ProductOptionsModal = ({ product, onClose, handleQuantityChange, popupQuantities }) => {
    if (!product) return null;

    const variants = product.variants?.length
        ? product.variants
        : [
            {
                weight: "Standard",
                price: product.price,
                oldPrice: product.oldPrice,
            },
        ];

    return (
        <div onClick={onClose} className="fixed inset-0 bg-black/10 bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-lg shadow-xl w-full max-w-sm relative">
                <button onClick={onClose} className="absolute -top-3 -right-3 cursor-pointer bg-gray-800 text-white rounded-full p-1.5 z-10 hover:bg-gray-600"><X className="w-5 h-5" /></button>
                <div className="p-4 border-b"><h2 className="text-lg font-bold text-gray-800">{product.title}</h2></div>
                <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
                    {variants.map((variant, index) => {
                        const cartItemId = getCartItemId(product.id, variant);
                        const quantityInCart = popupQuantities[cartItemId] || 0;

                        return (
                            <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <img src={product.image} alt={product.title} className="w-12 h-12 object-contain rounded-md bg-gray-100" />
                                    <div>
                                        <p className="font-semibold text-sm">{variant.weight || "Standard"}</p>
                                        <div className="flex items-baseline gap-2">
                                            <p className="text-gray-800 font-bold">
                                                {currencySymbolMap[currency]}
                                                {variant.price.toFixed(2)}
                                            </p>
                                            {variant.oldPrice && <p className="text-gray-400 text-xs line-through">
                                                {currencySymbolMap[currency]}{variant.oldPrice.toFixed(2)}
                                            </p>}
                                        </div>
                                    </div>
                                </div>

                                {/* QUANTITY CONTROL LOGIC */}
                                <div className="flex items-center gap-2">
                                    {quantityInCart === 0 ? (
                                        <button
                                            onClick={() => handleQuantityChange(product, variant, 1)}
                                            className="border border-[#FF6B21] text-[#FF6B21] cursor-pointer font-bold hover:bg-[#FF6B21] hover:text-white transition-colors py-1 px-5 rounded-md text-sm"
                                        >
                                            ADD
                                        </button>
                                    ) : (
                                        <div className="flex items-center border border-[#FF6B21] rounded-md text-sm">
                                            <button
                                                onClick={() => handleQuantityChange(product, variant, quantityInCart - 1)}
                                                className="px-2 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-l-md"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="font-bold text-gray-800 px-2 min-w-[24px] text-center">
                                                {quantityInCart}
                                            </span>
                                            <button
                                                onClick={() => handleQuantityChange(product, variant, quantityInCart + 1)}
                                                className="px-2 py-1 text-[#FF6B21] cursor-pointer font-bold text-lg hover:bg-orange-50 rounded-r-md"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
// ... ProductOptionsModal component end ...


const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const q = searchParams.get("q")?.toLowerCase() || "";
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    // 🔥🔥 CART/POPUP STATE (Integrated from SpecialProducts) 
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [popupQuantities, setPopupQuantities] = useState({});
    const userId = localStorage.getItem("userId");
    const [cartUpdateTrigger, setCartUpdateTrigger] = useState(0); // For UI refresh


    // Helper to transform product data (memoized)
    const transformProductData = useCallback((p) => {
        
        const variants = (p.weightPrices || []).map((v) => ({
            ...v,
            weight: v.weight && v.unit ? `${v.weight}${v.unit}` : v.weight || "Standard",
            price: parseFloat(v.salePrice) || parseFloat(v.price) || 0,
            oldPrice: v.salePrice ? parseFloat(v.price) : null
        }));

        if (variants.length === 0 && (p.price || p.oldPrice)) {
            variants.push({
                weight: "Standard",
                price: parseFloat(p.price) || 0,
                oldPrice: parseFloat(p.oldPrice) || null
            });
        }

        return {
            id: p.id,
            title: p.title || p.description,
            image: p.image || p.gallery?.[0] || "/placeholder.png",
            price: p.price,
            oldPrice: p.oldPrice,
            variants: variants
        };
    }, []);

    // Effect to fetch search results
    useEffect(() => {
        const fetchResults = async () => {
            if (!q) { setResults([]); return; }
            setLoading(true);
            try {
                const productsRef = collection(db, "yralfoods");
                const snapshot = await getDocs(productsRef);
                const matched = snapshot.docs
                    .map((doc) => ({ id: doc.id, ...doc.data() }))
                    .filter((prod) => prod.title?.toLowerCase().includes(q));

                setResults(matched.map(transformProductData));
            } catch (err) {
                console.error("Error querying products:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchResults();
    }, [q, transformProductData]);

    const handleOpenPopup = async (product) => {
        setSelectedProduct(product);
        setIsPopupOpen(true);

        const initial = {};
        const variants = product.variants?.length
            ? product.variants
            : [
                {
                    weight: "Standard",
                    price: product.price,
                    oldPrice: product.oldPrice,
                },
            ];

        // 1. Load Guest Cart
        if (!userId) {
            const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
            variants.forEach((v) => {
                const cartItemId = getCartItemId(product.id, v);
                const existing = guestCart.find((it) => it.id === cartItemId);
                initial[cartItemId] = existing ? existing.quantity : 0;
            });
            setPopupQuantities(initial);
            return;
        }

        // 2. Load User Cart (Firebase)
        await Promise.all(
            variants.map(async (v) => {
                const cartItemId = getCartItemId(product.id, v);
                try {
                    const cartRef = doc(db, "users", userId, "cart", cartItemId);
                    const cartSnap = await getDoc(cartRef);
                    initial[cartItemId] = cartSnap.exists()
                        ? cartSnap.data().quantity
                        : 0;
                } catch (err) {
                    console.error("Error reading cart doc:", err);
                    initial[cartItemId] = 0;
                }
            })
        );

        setPopupQuantities(initial);
    };

    const handleClosePopup = () => {
        setIsPopupOpen(false);
        setSelectedProduct(null);
        setCartUpdateTrigger(prev => prev + 1); // Trigger refresh of main cards
    };

    const handleQuantityChange = async (product, variant, newQuantity) => {
        const cartItemId = getCartItemId(product.id, variant);
        const finalQuantity = Math.max(0, newQuantity);

        // Update local popup quantities immediately for fast UI
        setPopupQuantities((prev) => ({
            ...prev,
            [cartItemId]: finalQuantity,
        }));

        // --- GUEST CART (localStorage) ---
        if (!userId) {
            let guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
            const existingIndex = guestCart.findIndex((item) => item.id === cartItemId);

            if (finalQuantity > 0) {
                if (existingIndex > -1) {
                    guestCart[existingIndex].quantity = finalQuantity;
                } else {
                    const newItem = {
                        id: cartItemId, // This is the unique ID
                        productId: product.id,
                        title: product.title,
                        image: product.image,
                        price: variant.price, // Use converted/transformed price
                        weight: variant.weight,
                        unit: variant.weight,
                        quantity: finalQuantity,
                    };
                    guestCart.push(newItem);
                }
            } else {
                guestCart = guestCart.filter((item) => item.id !== cartItemId);
            }

            localStorage.setItem("guestCart", JSON.stringify(guestCart));
            window.location.reload();
            return;
        }

        // --- FIRESTORE USER CART ---
        try {
            const cartRef = doc(db, "users", userId, "cart", cartItemId);

            if (finalQuantity > 0) {
                const cartData = {
                    productId: product.id,
                    title: product.title,
                    image: product.image,
                    price: variant.price,
                    weight: variant.weight,
                    unit: variant.weight,
                    quantity: finalQuantity,
                };
                await setDoc(cartRef, cartData, { merge: true });
                window.location.reload();
            } else {
                await deleteDoc(cartRef);
            }
        } catch (error) {
            console.error("❌ Firestore update error:", error);
        }
    };

    const getProductQuantity = (product) => {
        const singleVariant = product.variants?.[0];
        if (!singleVariant) return 0;

        const cartItemId = getCartItemId(product.id, singleVariant);
        if (!userId) {
            const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
            return guestCart.find(item => item.id === cartItemId)?.quantity || 0;
        } else {
            
            return 0; 
        }
    };

    useEffect(() => {
        
        if (cartUpdateTrigger > 0) {
            
        }
    }, [cartUpdateTrigger]);


    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h2 className="text-xl font-semibold mb-4">Search results for “{q}”</h2>

            {loading ? (
                <p>Loading...</p>
            ) : results.length === 0 ? (
                <p>No products found for "{q}".</p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                    {results.map((product) => {
                        const isMultiVariant = product.variants.length > 1;
                        const singleVariant = isMultiVariant ? null : product.variants[0];
                        const quantity = getProductQuantity(product); // Check initial cart quantity

                        return (
                            // 🔥 Change the main div to a Link component
                            <Link 
                                to={`/product/${product.id}`} // Adjust the path as per your routing setup
                                key={product.id}
                                className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col hover:shadow-lg transition-all duration-300 relative group"
                            >
                                
                                {/* Product Image/Link */}
                                <div className="w-full h-36 flex items-center justify-center p-4 relative cursor-pointer">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                </div>

                                {/* Product Info */}
                                <div className="p-3 flex-grow flex flex-col">
                                    <div className="flex-grow">
                                        <h3 className="text-sm font-bold text-gray-800 leading-tight">
                                            {product.title}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {product.variants[0]?.weight || "Standard"}
                                        </p>
                                    </div>
                                    <div className="flex justify-between items-center mt-3">
                                        <p className="text-base font-bold text-gray-900">
                                            {currencySymbolMap[currency]}
                                            {Number(product.variants[0]?.price || 0).toFixed(2)}
                                        </p>

                                        {/* ADD/Quantity Control Button */}
                                        <button
                                            type="button"
                                            // 🛑 Prevent the Link navigation when the button is clicked
                                            onClick={(e) => {
                                                e.preventDefault(); // This is crucial to stop the Link from navigating
                                                e.stopPropagation();
                                                handleOpenPopup(product);
                                            }}
                                            className="border-2 cursor-pointer border-[#FF6B21] bg-orange-50 text-[#FF6B21] font-bold py-1.5 px-5 rounded-lg hover:bg-[#FF6B21] hover:text-white transition-colors text-sm"
                                        >
                                            ADD
                                        </button>
                                        {/* Simplified to always open modal for search results for consistency */}
                                    </div>
                                </div>
                            </Link>
                            // ⬆️ Replaced the closing </div> with </Link>
                        );
                    })}
                </div>
            )}

            {/* The Modal is rendered based on selectedProduct state */}
            <ProductOptionsModal
                product={selectedProduct}
                onClose={handleClosePopup}
                handleQuantityChange={handleQuantityChange}
                popupQuantities={popupQuantities}
            />
        </div>
    );
};

export default SearchResults;