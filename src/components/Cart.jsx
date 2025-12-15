import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { CurrencyContext } from "./CurrencyContext"; // Adjust path if needed

// --- Currency Helpers ---
const currencySymbolMap = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    CAD: "C$"
};

const fetchConversionRate = async (from, to) => {
    try {
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();
        return data.rates[to] || 1;
    } catch (err) {
        console.error("Error fetching conversion rate:", err);
        return 1;
    }
};

// --- Helper to parse unit string like "20 g" or "1 kg" into grams ---
const parseUnitToGrams = (unitString) => {
    if (!unitString) return 0;
    const valueMatch = unitString.match(/([\d.]+)/);
    if (!valueMatch) return 0;
    const value = Number(valueMatch[1]);
    if (unitString.toLowerCase().includes("kg")) return value * 1000;
    return value; // default grams
};

// --- Order Summary Component ---
const OrderSummary = ({ items, subtotal, currency, conversionRate, currencySymbolMap, totalWeightInKg }) => {
    const shippingCost = 0.0;
    const points = 0.0;
    const walletBalance = 0.0;
    const MIN_WEIGHT_KG = 5;
    const tax = subtotal * 0.05;
    const total = subtotal + shippingCost + tax - points - walletBalance;
    const navigate = useNavigate();

    const remainingWeight = Math.max(0, MIN_WEIGHT_KG - totalWeightInKg);
    const progressPercentage = Math.min(100, (totalWeightInKg / MIN_WEIGHT_KG) * 100);

    const handlePlaceOrder = () => {
        const userId = localStorage.getItem("userId");
        if (!userId) {
            alert("Please log in or create an account to proceed.");
            navigate("/login?redirect=/checkout");
            return;
        }
        if (totalWeightInKg >= MIN_WEIGHT_KG) {
            navigate("/checkout");
        } else {
            alert(`Minimum ${MIN_WEIGHT_KG}kg is required to checkout.`);
        }
    };

    return (
        <aside className="mt-8 lg:mt-0 ">
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-lg font-bold text-gray-800 mb-6">Order Summary</h2>
                <div className="space-y-4">
                    {items.map((item) => {
                        const priceToUse = item.salePrice ? Number(item.salePrice) : Number(item.price);
                        return (
                            <div key={item.id} className="flex justify-between items-center">
                                <div className="flex items-center">
                                    <img src={item.image} alt={item.name} className="h-14 w-14 object-cover p-1 border rounded-md" />
                                    <div className="ml-4 text-sm">
                                        <p className="font-semibold text-gray-800">{item.name}</p>
                                        <p className="text-gray-500">
                                            {currencySymbolMap[currency]}{(priceToUse * conversionRate).toFixed(2)} × {item.quantity}
                                        </p>
                                    </div>
                                </div>
                                <p className="font-semibold text-gray-800">
                                    {currencySymbolMap[currency]}{(priceToUse * item.quantity * conversionRate).toFixed(2)}
                                </p>
                            </div>
                        );
                    })}
                </div>
                <div className="border-t border-gray-200 mt-6 pt-6 text-sm space-y-3">
                    <div className="flex justify-between text-gray-600">
                        <p>Subtotal</p>
                        <p className="font-medium text-gray-800">{currencySymbolMap[currency]}{(subtotal * conversionRate).toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <p>Shipping Cost</p>
                        <p className="font-medium text-gray-800">{currencySymbolMap[currency]}{(shippingCost * conversionRate).toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <p>Tax</p>
                        <p className="font-medium text-gray-800">{currencySymbolMap[currency]}{(tax * conversionRate).toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <p>Points</p>
                        <p className="font-medium text-green-600">-{currencySymbolMap[currency]}{(points * conversionRate).toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <p>Wallet Balance</p>
                        <p className="font-medium text-green-600">-{currencySymbolMap[currency]}{(walletBalance * conversionRate).toFixed(2)}</p>
                    </div>
                    <hr className="my-2" />
                    <div className="flex justify-between font-bold text-base text-gray-900">
                        <p>Total</p>
                        <p>{currencySymbolMap[currency]}{(total * conversionRate).toFixed(2)}</p>
                    </div>
                </div>
                <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-orange-500 hover:bg-orange-600 rounded-lg text-white font-semibold py-3 mt-6 transition-colors"
                >
                    Place Order
                </button>
            </div>
        </aside>
    );
};

// --- Main Shopping Cart Component ---
const ShoppingCart = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const MIN_WEIGHT_KG = 5;

    // Currency context
    const { currency: contextCurrency } = useContext(CurrencyContext);
    const getLocaleCurrency = () => {
        const userLocale = navigator.language || navigator.userLanguage;
        if (userLocale.startsWith("en-US")) return "USD";
        if (userLocale.startsWith("en-GB")) return "GBP";
        if (userLocale.startsWith("de") || userLocale.startsWith("fr")) return "EUR";
        return "INR";
    };
    const initialLocalCurrency = getLocaleCurrency();
    const currency = contextCurrency || initialLocalCurrency;
    const [conversionRate, setConversionRate] = useState(1);

    useEffect(() => {
        const convertPrices = async () => {
            if (currency === "INR") setConversionRate(1);
            else {
                const rate = await fetchConversionRate("INR", currency);
                setConversionRate(rate);
            }
        };
        convertPrices();
    }, [currency]);

    // Get userId safely
    const userIdStorage = localStorage.getItem("userId");
    const storedUser = userIdStorage ? JSON.parse(userIdStorage) : {};
    const userId = storedUser.phone || storedUser.uid;

    const updateLocalStorageCart = (updatedCart) => {
        localStorage.setItem("guestCart", JSON.stringify(updatedCart));
        setProducts(updatedCart.map(item => ({ ...item, weight: parseUnitToGrams(item.unit) })));
    };

    // Fetch cart
    useEffect(() => {
        const fetchCart = async () => {
            setLoading(true);
            try {
                let cartItems = [];
                if (userId) {
                    const cartRef = collection(db, "users", userId, "cart");
                    const snapshot = await getDocs(cartRef);
                    cartItems = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
                } else {
                    cartItems = JSON.parse(localStorage.getItem("guestCart")) || [];
                }

                const processedItems = cartItems.map((item, index) => ({
                    ...item,
                    id: item.id || `guest-${index}`, // UNIQUE ID
                    name: item.title || item.name || "Product",
                    image: item.image || "/placeholder.png",
                    price: Number(item.price) || 0,
                    salePrice: item.salePrice || "",
                    quantity: Number(item.quantity) || 1,
                    unit: item.unit || "0 g",
                    discount: item.discount || "",
                    weight: parseUnitToGrams(item.unit),
                }));

                setProducts(processedItems);
            } catch (err) {
                console.error("Error fetching cart:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCart();
    }, [userId]);

    // Quantity handlers
    const handleIncreaseQuantity = async (product) => {
        const newQuantity = product.quantity + 1;
        if (userId) {
            await updateDoc(doc(db, "users", userId, "cart", product.id), { quantity: newQuantity });
        }
        setProducts(prev => prev.map(p => p.id === product.id ? { ...p, quantity: newQuantity } : p));
        if (!userId) updateLocalStorageCart(products.map(p => p.id === product.id ? { ...p, quantity: newQuantity } : p));
    };

    const handleDecreaseQuantity = async (product) => {
        if (product.quantity <= 1) return;
        const newQuantity = product.quantity - 1;
        if (userId) {
            await updateDoc(doc(db, "users", userId, "cart", product.id), { quantity: newQuantity });
        }
        setProducts(prev => prev.map(p => p.id === product.id ? { ...p, quantity: newQuantity } : p));
        if (!userId) updateLocalStorageCart(products.map(p => p.id === product.id ? { ...p, quantity: newQuantity } : p));
    };

    const handleRemoveProduct = async (id) => {
        if (userId) {
            await deleteDoc(doc(db, "users", userId, "cart", id));
        }
        const updatedCart = products.filter(p => p.id !== id);
        setProducts(updatedCart);
        if (!userId) updateLocalStorageCart(updatedCart);
    };

    const totalWeightInKg = products.reduce((acc, p) => acc + (p.weight || 0) * p.quantity, 0) / 1000;
    const subtotal = products.reduce((acc, p) => {
        const priceToUse = p.salePrice ? Number(p.salePrice) : Number(p.price);
        return acc + priceToUse * p.quantity;
    }, 0);

    const handleCheckout = () => {
        if (!userId) {
            alert("Please log in or create an account to proceed.");
            navigate("/login?redirect=/checkout");
            return;
        }
        if (totalWeightInKg >= MIN_WEIGHT_KG) navigate("/checkout");
        else alert(`Minimum ${MIN_WEIGHT_KG}kg is required to checkout.`);
    };

    if (loading) return <p className="text-center mt-10">Loading your cart...</p>;

    return (
        <div className="bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                <main className="lg:col-span-2">
                    {/* Cart items and weight bar */}
                    {totalWeightInKg < MIN_WEIGHT_KG && (
                        <div className="bg-orange-500 p-4 rounded-lg text-white mb-6">
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="p-2 rounded-full bg-orange-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 15v2m-6-4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-base font-semibold">Minimum {MIN_WEIGHT_KG} kg of order required</p>
                                    <p className="text-sm">Add {(MIN_WEIGHT_KG - totalWeightInKg).toFixed(2)} kg more</p>
                                </div>
                            </div>
                            <div className="w-full bg-orange-100 rounded-full h-2.5">
                                <div className="bg-orange-400 h-2.5 rounded-full transition-all duration-500" style={{ width: `${Math.min(100, (totalWeightInKg / MIN_WEIGHT_KG) * 100)}%` }}></div>
                            </div>
                        </div>
                    )}

                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h1 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h1>
                        {products.length === 0 ? <p className="text-center text-gray-600 py-12">Your cart is empty 🛒</p> : (
                            <div>
                                {/* Desktop grid */}
                                <div className="hidden md:grid grid-cols-12 gap-4 border-t border-b border-gray-200 py-3 font-semibold text-gray-600 text-sm text-center">
                                    <div className="col-span-1">Image</div>
                                    <div className="col-span-4 text-left">Product Name</div>
                                    <div className="col-span-2">Price</div>
                                    <div className="col-span-2">Quantity</div>
                                    <div className="col-span-1">Weight</div>
                                    <div className="col-span-1">Total</div>
                                    <div className="col-span-1">Action</div>
                                </div>
                                <div className="hidden md:block divide-y divide-gray-200">
                                    {products.map((product) => {
                                        const priceToUse = product.salePrice ? Number(product.salePrice) : Number(product.price);
                                        return (
                                            <div key={product.id} className="grid grid-cols-12 gap-4 py-4 items-center text-center">
                                                <div className="col-span-1">
                                                    <div className="bg-red-50 p-1 rounded-md">
                                                        <img src={product.image} alt={product.name} className="w-16 h-16 object-contain" />
                                                    </div>
                                                </div>
                                                <div className="col-span-4 text-left font-medium text-gray-800">{product.name} {product.discount ? `(${product.discount} off)` : ""}</div>
                                                <div className="col-span-2 font-medium text-gray-700">{currencySymbolMap[currency]}{(priceToUse * conversionRate).toFixed(2)}</div>
                                                <div className="col-span-2 flex justify-center">
                                                    <div className="flex items-center border rounded-md w-fit">
                                                        <button onClick={() => handleDecreaseQuantity(product)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md">-</button>
                                                        <span className="px-4 py-1 text-sm font-semibold">{product.quantity}</span>
                                                        <button onClick={() => handleIncreaseQuantity(product)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md">+</button>
                                                    </div>
                                                </div>
                                                <div className="col-span-1 text-gray-600 text-sm">{(product.weight / 1000).toFixed(2)} kg</div>
                                                <div className="col-span-1 font-bold text-orange-500">{currencySymbolMap[currency]}{(priceToUse * product.quantity * conversionRate).toFixed(2)}</div>
                                                <div className="col-span-1 flex justify-center">
                                                    <button onClick={() => handleRemoveProduct(product.id)} className="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-100 rounded-full p-2 transition-colors">&times;</button>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Checkout buttons */}
                    <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <button onClick={() => navigate("/")} className="w-full md:w-auto bg-orange-500 text-white font-semibold py-3 px-6 rounded-md hover:bg-orange-600 transition-colors">Continue Shopping</button>
                    </div>
                </main>

                <OrderSummary 
                    items={products} 
                    subtotal={subtotal} 
                    currency={currency}
                    conversionRate={conversionRate}
                    currencySymbolMap={currencySymbolMap}
                    totalWeightInKg={totalWeightInKg}
                />
            </div>
        </div>
    );
};

export default ShoppingCart;
