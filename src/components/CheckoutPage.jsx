import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import {
    doc,
    getDoc,
    updateDoc,
    collection,
    getDocs,
    addDoc,
    query,
    where,
    deleteDoc,
} from "firebase/firestore";
import { CurrencyContext } from "./CurrencyContext";

// --- Currency Map ---
const currencySymbolMap = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    CAD: "C$",
    NLD: "€",
};

// --- Fetch exchange rate ---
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

// --- Parse "20 g", "1.5 kg", "2 x 500 g" → grams ---
const parseUnitToGrams = (unitString) => {
    if (!unitString) return 0;
    const s = String(unitString).toLowerCase();
    try {
        if (s.includes("kg")) {
            const valueMatch = s.match(/([\d.]+)/);
            if (valueMatch) return Number(valueMatch[1]) * 1000;
        } else if (s.includes("x")) {
            const matches = s.matchAll(/([\d.]+)/g);
            const values = Array.from(matches, (m) => Number(m[1]));
            if (values.length >= 2) {
                return values[0] * values[1];
            } else if (values.length === 1) {
                return values[0];
            }
        } else {
            const valueMatch = s.match(/([\d.]+)/);
            if (valueMatch) return Number(valueMatch[1]);
        }
    } catch (err) {
        console.error("Error parsing unit:", unitString, err);
    }
    return 0;
};

// --- Razorpay Script Loader ---
const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')) {
             return resolve(true);
        }
        if (window.Razorpay) {
            return resolve(true);
        }

        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
            resolve(true);
        };
        script.onerror = () => {
            console.error("Razorpay SDK failed to load.");
            resolve(false);
        };
        document.body.appendChild(script);
    });
};

// --- Updated Address Form Component ---
const AddAddressForm = ({ newAddress, handleChange, onCancel, onSave, addressType }) => (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Add New {addressType === "shipping" ? "Shipping" : "Billing"} Address
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
                type="text"
                name="firstName"
                placeholder="First Name *"
                value={newAddress.firstName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
                type="text"
                name="lastName"
                placeholder="Last Name *"
                value={newAddress.lastName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
                type="text"
                name="country"
                placeholder="Country *"
                value={newAddress.country}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2"
            />
            <input
                type="email"
                name="email"
                placeholder="Email *"
                value={newAddress.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={newAddress.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            
            <input
                type="text"
                name="houseNumber"
                placeholder="House / Apt / Flat Number *"
                value={newAddress.houseNumber}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2"
            />
            <input
                type="text"
                name="streetAddress1"
                placeholder="Street Address (Line 1) *"
                value={newAddress.streetAddress1}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2"
            />
            <input
                type="text"
                name="streetAddress2"
                placeholder="Street Address (Line 2 - Optional)"
                value={newAddress.streetAddress2}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2"
            />
            <input
                type="text"
                name="city"
                placeholder="City / Town *"
                value={newAddress.city}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
                type="text"
                name="state"
                placeholder="State / Province / Region *"
                value={newAddress.state}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
                type="text"
                name="zipCode"
                placeholder="ZIP / Postal Code *"
                value={newAddress.zipCode}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2"
            />
            <textarea
                name="deliveryInstructions"
                placeholder="Delivery Instructions (Optional)"
                value={newAddress.deliveryInstructions}
                onChange={handleChange}
                rows="3"
                className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2"
            />
        </div>
        <div className="flex justify-end space-x-2 mt-4">
            <button
                onClick={onCancel}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition-colors"
            >
                Cancel
            </button>
            <button
                onClick={onSave}
                className="px-4 py-2 rounded bg-orange-600 text-white hover:bg-orange-500 transition-colors"
            >
                Save Address
            </button>
        </div>
    </div>
);

// --- Address Display Card Component ---
const AddressCard = ({ address, isSelected, onSelect, addressIndex, addressType }) => {
    const fullAddress = [
        address.houseNumber,
        address.streetAddress1,
        address.streetAddress2,
        address.city,
        address.state,
        address.zipCode,
        address.country
    ].filter(Boolean).join(", ");

    return (
        <div
            className={`bg-white p-6 rounded-lg border-2 transition-colors ${
                isSelected ? "border-orange-500 shadow-md" : "border-gray-200"
            }`}
        >
            <div className="flex items-start">
                <input
                    id={`${addressType}-address-${addressIndex}`}
                    name={`${addressType}_address`}
                    type="radio"
                    checked={isSelected}
                    onChange={onSelect}
                    className="h-4 w-4 mt-1 text-orange-600 border-gray-300 focus:ring-orange-500"
                />
                <div className="ml-3 text-sm flex-1">
                    <p className="font-bold text-gray-800 mb-2">
                        {address.firstName} {address.lastName}
                    </p>
                    <p className="text-gray-600 mb-1">{fullAddress}</p>
                    <p className="text-gray-600 mt-2">
                        <span className="font-medium">Email:</span> {address.email}
                    </p>
                    <p className="text-gray-600 mt-1">
                        <span className="font-medium">Phone:</span> {address.phone}
                    </p>
                    {address.deliveryInstructions && (
                        <p className="text-gray-500 mt-2 text-xs italic">
                            Note: {address.deliveryInstructions}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

const CheckoutPage = () => {
    const [shippingAddresses, setShippingAddresses] = useState([]);
    const [billingAddresses, setBillingAddresses] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showAddShipping, setShowAddShipping] = useState(false);
    const [showAddBilling, setShowAddBilling] = useState(false);
    
    const [userId, setUserId] = useState(null);
    const [userEmail, setUserEmail] = useState("");
    const [formType, setFormType] = useState("");
    const [selectedPayment, setSelectedPayment] = useState("");
    
    const [razorpayReady, setRazorpayReady] = useState(false);

    const [newAddress, setNewAddress] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        country: "",
        houseNumber: "",
        streetAddress1: "",
        streetAddress2: "",
        city: "",
        state: "",
        zipCode: "",
        deliveryInstructions: "",
    });

    const [selectedShippingAddress, setSelectedShippingAddress] = useState(null);
    const [selectedBillingAddress, setSelectedBillingAddress] = useState(null);
    const [shippingRules, setShippingRules] = useState([]);
    const [deliveryType, setDeliveryType] = useState("");
    const [shippingCost, setShippingCost] = useState(0);

    const [couponCode, setCouponCode] = useState("");
    const [discount, setDiscount] = useState(0);
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [couponMessage, setCouponMessage] = useState("");

    const navigate = useNavigate();

    const { currency: contextCurrency } = useContext(CurrencyContext);
    const [localCurrency, setLocalCurrency] = useState("INR");
    const currency = contextCurrency || localCurrency;
    const [conversionRate, setConversionRate] = useState(1);

    useEffect(() => {
        if (!contextCurrency) {
            const userLocale = navigator.language || navigator.userLanguage;
            if (userLocale.startsWith("en-US")) setLocalCurrency("USD");
            else if (userLocale.startsWith("en-GB")) setLocalCurrency("GBP");
            else if (userLocale.startsWith("de") || userLocale.startsWith("fr")) setLocalCurrency("EUR");
            else setLocalCurrency("INR");
        }
    }, [contextCurrency]);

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
    
    useEffect(() => {
        loadRazorpayScript().then(isLoaded => {
            setRazorpayReady(isLoaded);
        });
    }, []);

    const generateOrderId = () => Math.floor(100000 + Math.random() * 900000);

    const clearUserCart = async () => {
        if (!userId) return;
        try {
            const cartRef = collection(db, "users", userId, "cart");
            const cartSnapshot = await getDocs(cartRef);
            const deletePromises = cartSnapshot.docs.map((c) => deleteDoc(c.ref));
            await Promise.all(deletePromises);
        } catch (err) {
            console.error("Error clearing cart:", err);
        }
    };

    const sendOrderSuccessEmail = async (orderData) => {
        const email =
            orderData.email ||
            orderData.shippingAddress?.email ||
            orderData.billingAddress?.email;

        if (!email) {
            console.warn("No email found for order:", orderData.orderId);
            return;
        }

        console.log(`Simulating email to ${email} for order ${orderData.orderId}`);
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const uidStorage = localStorage.getItem("userId");
                
                if (!uidStorage) {
                    console.warn("User ID not found in localStorage. Redirecting.");
                    navigate("/login?redirect=/checkout");
                    return;
                }

                const user = JSON.parse(uidStorage);
                const cleanUserId = user.phone || user.uid; 
                setUserId(cleanUserId); 
                
                if (cleanUserId) {
                    const userRef = doc(db, "users", cleanUserId); 
                    const userSnap = await getDoc(userRef);
                    
                    if (userSnap.exists()) {
                        const userData = userSnap.data();
                        setShippingAddresses(userData.shippingAddresses || []);
                        setBillingAddresses(userData.billingAddresses || []);
                        setUserEmail(userData.email || "");
                    }

                    const cartCol = collection(db, "users", cleanUserId, "cart"); 
                    const cartSnap = await getDocs(cartCol);
                    
                    const items = cartSnap.docs.map((d) => {
                        const data = d.data();
                        const unitField = data.unit || data.weightUnit || data.weight || "0 g";
                        return {
                            id: d.id,
                            ...data,
                            name: data.name || data.title || "Product",
                            image: data.image || "/placeholder.png",
                            price: Number(data.price) || 0,
                            salePrice: data.salePrice || "",
                            quantity: Number(data.quantity) || 1,
                            unit: unitField,
                            weight: parseUnitToGrams(unitField),
                        };
                    });
                    setCartItems(items);
                } else {
                    console.error("Clean user ID extraction failed.");
                    navigate("/login?redirect=/checkout");
                }
            } catch (err) {
                console.error("Error fetching checkout data:", err);
                setError("Failed to load data.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [navigate, contextCurrency]);

    useEffect(() => {
        const fetchRules = async () => {
            if (!selectedShippingAddress || !selectedShippingAddress.country) {
                setShippingRules([]);
                return;
            }
            const countryName = selectedShippingAddress.country;
            try {
                const rulesRef = collection(db, "shippingCountries", countryName, "rules");
                const rulesSnap = await getDocs(rulesRef);
                const rules = rulesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
                setShippingRules(rules);
            } catch (err) {
                console.error("Error fetching shipping rules:", err);
                setShippingRules([]);
            }
        };
        fetchRules();
    }, [selectedShippingAddress]);

    useEffect(() => {
        const recalc = () => {
            if (!selectedShippingAddress || !deliveryType || shippingRules.length === 0) {
                setShippingCost(0);
                return;
            }
            const rule = shippingRules.find((r) => r.shippingType === deliveryType);
            if (!rule) return setShippingCost(0);

            let cost = parseFloat(rule.amount) || 0;
            setShippingCost(cost);
        };
        recalc();
    }, [deliveryType, shippingRules, selectedShippingAddress, cartItems]);

    const handleAddNewAddressChange = (e) => {
        const { name, value } = e.target;
        setNewAddress((prev) => ({ ...prev, [name]: value }));
    };

    const saveNewAddress = async () => {
        // Validation
        const requiredFields = [
            'firstName', 'lastName', 'email', 'phone', 'country',
            'houseNumber', 'streetAddress1', 'city', 'state', 'zipCode'
        ];
        
        for (const field of requiredFields) {
            if (!newAddress[field]?.trim()) {
                alert(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
                return;
            }
        }

        let updatedShipping = [...shippingAddresses];
        let updatedBilling = [...billingAddresses];
        
        if (formType === "shipping") updatedShipping.push(newAddress);
        else if (formType === "billing") updatedBilling.push(newAddress);

        if (userId) {
            try {
                const updates = {};
                if (formType === "shipping") updates.shippingAddresses = updatedShipping;
                if (formType === "billing") updates.billingAddresses = updatedBilling;
                await updateDoc(doc(db, "users", userId), updates);
            } catch (err) {
                console.error("Failed to save address:", err);
            }
        }

        if (formType === "shipping") {
            setShippingAddresses(updatedShipping);
            setShowAddShipping(false);
        } else {
            setBillingAddresses(updatedBilling);
            setShowAddBilling(false);
        }

        setNewAddress({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            country: "",
            houseNumber: "",
            streetAddress1: "",
            streetAddress2: "",
            city: "",
            state: "",
            zipCode: "",
            deliveryInstructions: "",
        });
    };

    const handleShippingAddressChange = (address) => {
        setSelectedShippingAddress(address);
        setDeliveryType("");
        setShippingCost(0);
    };

    const handleBillingAddressChange = (address) => {
        setSelectedBillingAddress(address);
    };

    // NEW: Copy shipping address to billing
    const copyShippingToBilling = () => {
        if (!selectedShippingAddress) {
            alert("Please select a shipping address first");
            return;
        }
        setSelectedBillingAddress(selectedShippingAddress);
    };

    const handleDeliveryTypeChange = (value) => {
        setDeliveryType(value);
    };

    const subTotal = cartItems.reduce((acc, item) => {
        const priceToUse = item.salePrice ? Number(item.salePrice) : Number(item.price);
        return acc + priceToUse * item.quantity;
    }, 0);

    const totalWeightInKg =
        cartItems.reduce((acc, item) => acc + (item.weight || 0) * item.quantity, 0) / 1000;

    const tax = subTotal * 0.05;
    const points = 0;
    const walletBalance = 0;
    const total = subTotal + shippingCost + tax - points - walletBalance - discount;

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) {
            setCouponMessage("Please enter a coupon code.");
            return;
        }

        try {
            const q = query(collection(db, "coupons"), where("code", "==", couponCode.trim()));
            const snap = await getDocs(q);
            if (snap.empty) {
                setCouponMessage("Invalid coupon code.");
                setDiscount(0);
                setAppliedCoupon(null);
                return;
            }

            const c = snap.docs[0].data();
            if (subTotal < (c.minOrder || 0)) {
                setCouponMessage(`Minimum order ${currencySymbolMap[currency]}${(c.minOrder * conversionRate).toFixed(2)} required.`);
                return;
            }

            let d = c.type === "percentage" ? (subTotal * c.value) / 100 : c.value || 0;
            if (c.maxDiscount) d = Math.min(d, c.maxDiscount);
            setDiscount(d);
            setAppliedCoupon({ ...c, code: couponCode.trim() });
            setCouponMessage("Coupon applied!");
        } catch (err) {
            console.error("Coupon apply error:", err);
            setCouponMessage("Failed to apply coupon.");
        }
    };

    const openRazorpay = () => {
        if (!razorpayReady) {
             alert("Payment gateway is not ready yet. Please try again in a moment.");
             return;
        }
        
        const finalCurrencyAmount = Math.round(total * conversionRate * 100);
        const finalCurrencyCode = currency;

        const options = {
            key: "rzp_test_RI9gZESaLL6kwt",
            amount: finalCurrencyAmount,
            currency: finalCurrencyCode,
            name: "Yral Foods",
            description: "Order Payment",
            handler: async function (response) {
                const orderId = generateOrderId();
                const orderData = {
                    userId,
                    orderId,
                    items: cartItems,
                    subTotal,
                    shippingCost,
                    tax,
                    discount,
                    couponCode: appliedCoupon ? appliedCoupon.code : null,
                    total,
                    paymentId: response.razorpay_payment_id,
                    paymentMethod: "Razorpay",
                    createdAt: new Date(),
                    shippingAddress: selectedShippingAddress,
                    billingAddress: selectedBillingAddress,
                    deliveryType,
                    totalWeightInKg,
                    email: userEmail,
                };
                try {
                    await addDoc(collection(db, "orders"), orderData);
                    await sendOrderSuccessEmail(orderData);
                    if (userId) await clearUserCart();
                    else localStorage.removeItem("guestCart");
                    alert("Order placed successfully!");
                    navigate("/account");
                } catch (err) {
                    console.error("Failed to save order:", err);
                    alert("There was an issue processing your order.");
                }
            },
            theme: { color: "#f97316" },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    const handlePlaceOrder = () => {
        if (!selectedPayment) return alert("Select a payment method.");
        if (!selectedShippingAddress) return alert("Select a shipping address.");
        if (!selectedBillingAddress) return alert("Select a billing address.");
        if (!deliveryType) return alert("Select a delivery type.");
        if (totalWeightInKg < 5) return alert("Minimum 5kg required.");

        if (selectedPayment === "RAZORPAY") openRazorpay();
        else if (selectedPayment === "COD") {
            (async () => {
                const orderId = generateOrderId();
                const orderData = {
                    userId,
                    orderId,
                    items: cartItems,
                    subTotal,
                    shippingCost,
                    tax,
                    discount,
                    couponCode: appliedCoupon ? appliedCoupon.code : null,
                    total,
                    paymentMethod: "COD",
                    createdAt: new Date(),
                    shippingAddress: selectedShippingAddress,
                    billingAddress: selectedBillingAddress,
                    deliveryType,
                    totalWeightInKg,
                    email: userEmail,
                };
                try {
                    await addDoc(collection(db, "orders"), orderData);
                    await sendOrderSuccessEmail(orderData);
                    if (userId) await clearUserCart();
                    else localStorage.removeItem("guestCart");
                    alert("Order placed successfully!");
                    navigate("/account");
                } catch (err) {
                    console.error("Order save failed:", err);
                    alert("Error saving order.");
                }
            })();
        }
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;
    if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

    return (
        <div className="bg-white min-h-screen">
            <main className="max-w-8xl mx-auto pt-8 pb-24 px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-3 lg:gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Shipping Address */}
                        <section className="p-6 border border-gray-200 bg-gray-50 rounded-lg">
                            <div className="flex justify-between items-center mb-4 border-b pb-2">
                                <h2 className="text-xl font-bold text-gray-800">Shipping Address</h2>
                                {!showAddShipping && (
                                    <button
                                        onClick={() => {
                                            setFormType("shipping");
                                            setShowAddShipping(true);
                                        }}
                                        className="text-sm font-medium text-orange-600 hover:text-orange-500"
                                    >
                                        + Add New
                                    </button>
                                )}
                            </div>
                            
                            {showAddShipping ? (
                                <AddAddressForm
                                    newAddress={newAddress}
                                    handleChange={handleAddNewAddressChange}
                                    onCancel={() => setShowAddShipping(false)}
                                    onSave={saveNewAddress}
                                    addressType="shipping"
                                />
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {shippingAddresses.length === 0 ? (
                                        <div className="p-4 bg-white rounded border border-gray-200">
                                            <p className="text-gray-600">No shipping address saved.</p>
                                        </div>
                                    ) : (
                                        shippingAddresses.map((address, i) => (
                                            <AddressCard
                                                key={i}
                                                address={address}
                                                isSelected={selectedShippingAddress === address}
                                                onSelect={() => handleShippingAddressChange(address)}
                                                addressIndex={i}
                                                addressType="shipping"
                                            />
                                        ))
                                    )}
                                </div>
                            )}
                        </section>

                        {/* Billing Address */}
                        <section className="p-6 border border-gray-200 bg-gray-50 rounded-lg">
                            <div className="flex justify-between items-center mb-4 border-b pb-2">
                                <h2 className="text-xl font-bold text-gray-800">Billing Address</h2>
                                <div className="flex gap-2">
                                    <button
                                        onClick={copyShippingToBilling}
                                        className="text-sm font-medium text-orange-600 hover:text-orange-500 border border-orange-600 hover:border-orange-500 px-3 py-1 rounded transition-colors"
                                    >
                                        Same as Shipping
                                    </button>
                                    {!showAddBilling && (
                                        <button
                                            onClick={() => {
                                                setFormType("billing");
                                                setShowAddBilling(true);
                                            }}
                                            className="text-sm font-medium text-orange-600 hover:text-orange-500"
                                        >
                                            + Add New
                                        </button>
                                    )}
                                </div>
                            </div>
                            
                            {showAddBilling ? (
                                <AddAddressForm
                                    newAddress={newAddress}
                                    handleChange={handleAddNewAddressChange}
                                    onCancel={() => setShowAddBilling(false)}
                                    onSave={saveNewAddress}
                                    addressType="billing"
                                />
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {billingAddresses.length === 0 && !selectedBillingAddress ? (
                                        <div className="p-4 bg-white rounded border border-gray-200">
                                            <p className="text-gray-600">No billing address saved.</p>
                                        </div>
                                    ) : selectedBillingAddress && !billingAddresses.includes(selectedBillingAddress) ? (
                                        <AddressCard
                                            address={selectedBillingAddress}
                                            isSelected={true}
                                            onSelect={() => {}}
                                            addressIndex={0}
                                            addressType="billing"
                                        />
                                    ) : (
                                        billingAddresses.map((address, i) => (
                                            <AddressCard
                                                key={i}
                                                address={address}
                                                isSelected={selectedBillingAddress === address}
                                                onSelect={() => handleBillingAddressChange(address)}
                                                addressIndex={i}
                                                addressType="billing"
                                            />
                                        ))
                                    )}
                                </div>
                            )}
                        </section>

                        {/* Delivery Type */}
                        <section className="p-6 border border-gray-200 bg-gray-50 rounded-lg mb-6">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">Delivery Type</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {shippingRules.length > 0 ? (
                                    shippingRules.map((rule) => (
                                        <label
                                            key={rule.id}
                                            className={`flex items-center p-4 bg-white border border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition-colors ${deliveryType === rule.shippingType ? "border-orange-500 shadow-md" : ""
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="deliveryType"
                                                value={rule.shippingType}
                                                checked={deliveryType === rule.shippingType}
                                                onChange={() => handleDeliveryTypeChange(rule.shippingType)}
                                                className="h-4 w-4 text-orange-600 border-gray-300 focus:ring-orange-500"
                                            />
                                            <span className="ml-3 text-gray-700">{rule.shippingType}</span>
                                        </label>
                                    ))
                                ) : (
                                    <p className="text-gray-600">No delivery options available for this address.</p>
                                )}
                            </div>
                        </section>

                        {/* Payment Method */}
                        <section className="p-6 border border-gray-200 bg-gray-50 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Method</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <label
                                    className={`flex items-center p-4 bg-white border border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition-colors ${selectedPayment === "COD" ? "border-orange-500 shadow-md" : ""
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="COD"
                                        checked={selectedPayment === "COD"}
                                        onChange={() => setSelectedPayment("COD")}
                                        className="h-4 w-4 text-orange-600 border-gray-300 focus:ring-orange-500"
                                    />
                                    <span className="ml-3 text-gray-700">Cash On Delivery</span>
                                </label>
                                <label
                                    className={`flex items-center p-4 bg-white border border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 transition-colors ${selectedPayment === "RAZORPAY" ? "border-orange-500 shadow-md" : ""
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="RAZORPAY"
                                        checked={selectedPayment === "RAZORPAY"}
                                        onChange={() => setSelectedPayment("RAZORPAY")}
                                        className="h-4 w-4 text-orange-600 border-gray-300 focus:ring-orange-500"
                                        disabled={!razorpayReady}
                                    />
                                    <span className="ml-3 text-gray-700">Razorpay</span>
                                </label>
                            </div>
                            {!razorpayReady && selectedPayment === "RAZORPAY" && (
                                <p className="text-sm text-yellow-600 mt-2">Loading payment gateway...</p>
                            )}
                        </section>
                    </div>

                    {/* Order Summary */}
                    <section className="mt-10 lg:mt-0">
                        <div className="p-6 border border-gray-200 rounded-lg bg-gray-50 sticky top-4">
                            <h2 className="text-lg font-bold text-gray-800 mb-6">Order Summary</h2>
                            <div className="space-y-4 max-h-96 overflow-y-auto">
                                {cartItems.map((item) => {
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
                                            <div className="text-right">
                                                <p className="font-semibold text-gray-800">
                                                    {currencySymbolMap[currency]}{(priceToUse * item.quantity * conversionRate).toFixed(2)}
                                                </p>
                                                <p className="text-xs text-gray-500"> {((item.weight * item.quantity) / 1000).toFixed(2)} kg</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <dl className="mt-6 border-t border-gray-200 pt-6 space-y-4">
                                <div className="flex justify-between text-sm">
                                    <dt className="text-gray-700">Total Weight</dt>
                                    <dd className="text-gray-900">{totalWeightInKg.toFixed(2)} kg</dd>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <dt className="text-gray-700">Subtotal</dt>
                                    <dd className="text-gray-900">{currencySymbolMap[currency]} {(subTotal * conversionRate).toFixed(2)}</dd>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <dt className="text-gray-700">Shipping</dt>
                                    <dd className="text-gray-900">{currencySymbolMap[currency]} {(shippingCost * conversionRate).toFixed(2)}</dd>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <dt className="text-gray-700">Tax</dt>
                                    <dd className="text-gray-900">{currencySymbolMap[currency]} {(tax * conversionRate).toFixed(2)}</dd>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <dt className="text-gray-700">Points</dt>
                                    <dd className="text-gray-900">-{currencySymbolMap[currency]} {(points * conversionRate).toFixed(2)}</dd>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <dt className="text-gray-700">Wallet</dt>
                                    <dd className="text-gray-900">-{currencySymbolMap[currency]} {(walletBalance * conversionRate).toFixed(2)}</dd>
                                </div>

                                {discount > 0 && (
                                    <div className="flex justify-between text-sm text-green-600">
                                        <dt className="font-medium">Coupon Discount</dt>
                                        <dd className="font-medium">-{currencySymbolMap[currency]} {(discount * conversionRate).toFixed(2)}</dd>
                                    </div>
                                )}

                                <div className="border-t border-gray-300 pt-4 flex justify-between text-base font-medium">
                                    <dt>Total</dt>
                                    <dd>{currencySymbolMap[currency]} {(total * conversionRate).toFixed(2)}</dd>
                                </div>
                            </dl>

                            {/* Coupon Section */}
                            <div className="mt-6">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        placeholder="Enter Coupon Code"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                                    />
                                    <button
                                        onClick={handleApplyCoupon}
                                        className="whitespace-nowrap border border-orange-500 text-orange-500 py-2 px-4 font-semibold hover:bg-orange-500 hover:text-white transition-colors rounded">
                                        Apply
                                    </button>
                                </div>
                                {couponMessage && (
                                    <p className={`mt-2 text-sm ${discount > 0 ? "text-green-600" : "text-red-500"}`}>{couponMessage}</p>
                                )}
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                className="mt-6 w-full bg-orange-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-orange-500 transition-colors"
                            >
                                Place Order
                            </button>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default CheckoutPage;