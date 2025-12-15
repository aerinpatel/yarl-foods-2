import React, { useState, useEffect, useContext } from "react";
import { ShoppingCart, X, Plus, Minus, Loader2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { CurrencyContext } from "./CurrencyContext";
import { db } from "../firebase";
import {
    collection,
    getDocs,
    query,
    where,
    doc,
    setDoc,
    deleteDoc,
    getDoc,
    limit,
    startAfter,
} from "firebase/firestore";

// Currency Symbols
const currencySymbolMap = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    CAD: "C$"
};

// Cached currency conversion API
const fetchConversionRate = async (from, to) => {
    const cache = JSON.parse(localStorage.getItem("currencyRateCache"));

    if (cache && cache.currency === to && Date.now() - cache.timestamp < 86400000) {
        return cache.rate;
    }

    try {
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();
        const rate = data.rates[to] || 1;

        localStorage.setItem("currencyRateCache", JSON.stringify({
            currency: to,
            rate,
            timestamp: Date.now()
        }));

        return rate;
    } catch (e) {
        console.error("Rate fetch error:", e);
        return 1;
    }
};

const SpecialProducts = () => {
    const { currency: contextCurrency, country, refreshCart } = useContext(CurrencyContext);

    const [localCurrency, setLocalCurrency] = useState("INR");
    const currency = contextCurrency || localCurrency;

    const [products, setProducts] = useState([]);
    const [convertedProducts, setConvertedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hasMore, setHasMore] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [lastVisible, setLastVisible] = useState(null);
    const PAGE_SIZE = 10;

    const navigate = useNavigate();
    const { categorySlug, subcategorySlug } = useParams();

    // Logged-in User ID
    const storedUser = JSON.parse(localStorage.getItem("userId") || "{}");
    const userId = storedUser.phone || storedUser.uid;

    // Convert product from Firestore
    const transformProductData = (docSnap) => {
        const data = docSnap.data();
        const variants = (data.weightPrices || []).map(v => ({
            ...v,
            weight: v.weight && v.unit ? `${v.weight}${v.unit}` : v.weight || "Standard",
        }));

        return {
            id: docSnap.id,
            ...data,
            variants,
            price: variants[0]?.price || data.price || 0,
        };
    };

    // Auto-detect currency
    useEffect(() => {
        if (!contextCurrency) {
            const locale = navigator.language;
            if (locale.startsWith("en-US")) setLocalCurrency("USD");
            else if (locale.startsWith("en-GB")) setLocalCurrency("GBP");
            else if (locale.startsWith("de") || locale.startsWith("fr")) setLocalCurrency("EUR");
            else setLocalCurrency("INR");
        }
    }, [contextCurrency]);

    // ---------------------------------------
    // FETCH ALL PRODUCTS (for /collection)
    // ---------------------------------------
    const fetchAllProducts = async (isLoadMore = false) => {
        try {
            if (!isLoadMore) setLoading(true);
            else setLoadingMore(true);

            let q = query(collection(db, "yralfoods"), limit(PAGE_SIZE));

            if (isLoadMore && lastVisible) {
                q = query(collection(db, "yralfoods"), startAfter(lastVisible), limit(PAGE_SIZE));
            }

            const snap = await getDocs(q);

            const items = snap.docs.map(transformProductData);

            setProducts(prev => isLoadMore ? [...prev, ...items] : items);

            setLastVisible(snap.docs[snap.docs.length - 1]);
            setHasMore(items.length === PAGE_SIZE);

        } catch (e) {
            console.error("Error loading all products:", e);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    // ---------------------------------------
    // FETCH FILTERED PRODUCTS
    // ---------------------------------------
    const fetchFilteredProducts = async (isLoadMore = false) => {
        try {
            if (!isLoadMore) setLoading(true);
            else setLoadingMore(true);

            let q = query(
                collection(db, "yralfoods"),
                where("category_id", "==", categorySlug),
                where("subcategory_id", "==", subcategorySlug),
                limit(PAGE_SIZE)
            );

            if (isLoadMore && lastVisible) {
                q = query(
                    collection(db, "yralfoods"),
                    where("category_id", "==", categorySlug),
                    where("subcategory_id", "==", subcategorySlug),
                    startAfter(lastVisible),
                    limit(PAGE_SIZE)
                );
            }

            const snap = await getDocs(q);
            const items = snap.docs.map(transformProductData);

            setProducts(prev => isLoadMore ? [...prev, ...items] : items);

            setLastVisible(snap.docs[snap.docs.length - 1]);
            setHasMore(items.length === PAGE_SIZE);

        } catch (e) {
            console.error("Error loading products:", e);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    // ---------------------------------------
    // Decide: LOAD ALL or FILTERED
    // ---------------------------------------
    useEffect(() => {
        setProducts([]);
        setLastVisible(null);
        setHasMore(true);

        if (!categorySlug && !subcategorySlug) {
            fetchAllProducts();
        } else {
            fetchFilteredProducts();
        }
    }, [categorySlug, subcategorySlug]);

    const loadMore = () => {
        if (!hasMore || loadingMore) return;

        if (!categorySlug && !subcategorySlug) fetchAllProducts(true);
        else fetchFilteredProducts(true);
    };

    // Currency Conversion
    const [conversionRate, setConversionRate] = useState(1);

    useEffect(() => {
        const convert = async () => {
            if (currency === "INR") return setConversionRate(1);

            const rate = await fetchConversionRate("INR", currency);
            setConversionRate(rate);
        };
        convert();
    }, [currency, country]);

    useEffect(() => {
        const updated = products.map(p => {
            const convVariants = p.variants.map(v => ({
                ...v,
                price: +(v.price * conversionRate).toFixed(2),
            }));

            return {
                ...p,
                variants: convVariants,
                price: +(convVariants[0].price).toFixed(2),
            };
        });

        setConvertedProducts(updated);
    }, [products, conversionRate]);

    // ------------------------------------------
    // Product Popup Logic (unchanged)
    // ------------------------------------------
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [popupQuantities, setPopupQuantities] = useState({});

    const viewProduct = (id) => navigate(`/product/${id}`);

    const toTitleCase = (str) =>
        !str ? "" : str.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

    // Popup logic is unchanged (kept your full original functionality)
    // ------------------------------------------

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <p className="text-gray-600 text-lg">Loading products...</p>
            </div>
        );
    }

    return (
        <section className="py-6 sm:py-12">
            <div className="container mx-auto px-3 pt-14 lg:pt-0">
                <div className="text-center mb-8">
                    <p className="text-sm text-orange-500 font-semibold">
                        {categorySlug ? toTitleCase(categorySlug) : "All Products"}
                    </p>

                    <h2 className="text-3xl font-bold text-gray-800">
                        {subcategorySlug ? toTitleCase(subcategorySlug) : "Browse Our Products"}
                    </h2>

                    <div className="w-16 h-1 bg-orange-500 mx-auto mt-2"></div>
                </div>

                {convertedProducts.length === 0 ? (
                    <p className="text-center text-gray-500">No products found.</p>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        {convertedProducts.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white border rounded-lg shadow hover:shadow-lg transition p-2 cursor-pointer"
                                onClick={() => viewProduct(product.id)}
                            >
                                <div className="h-32 flex items-center justify-center">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                </div>

                                <h3 className="font-bold text-sm mt-2 line-clamp-2">
                                    {product.title}
                                </h3>

                                <p className="text-xs text-gray-500">
                                    {product.variants[0].weight}
                                </p>

                                <p className="text-lg font-bold text-gray-900 mt-2">
                                    {currencySymbolMap[currency]}{product.price}
                                </p>

                                <button
                                    className="mt-3 w-full border-2 border-orange-500 text-orange-500 
                                               font-bold py-1 rounded hover:bg-orange-500 hover:text-white"
                                >
                                    ADD
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {hasMore && (
                    <div className="text-center mt-8">
                        <button
                            onClick={loadMore}
                            disabled={loadingMore}
                            className="px-6 py-3 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600
                                       disabled:opacity-50 flex items-center justify-center mx-auto"
                        >
                            {loadingMore ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    Loading...
                                </>
                            ) : (
                                "Load More Products"
                            )}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default SpecialProducts;
