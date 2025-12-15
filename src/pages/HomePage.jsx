import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { doc, setDoc, updateDoc, deleteDoc, collection, getDocs } from "firebase/firestore";

// Import your page components
import Hero from '../components/Hero';
import SpecialProducts from '../components/TrendingProducts';
import Poster from '../components/Poster';
import Products from '../components/Product';

const HomePage = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();
    
    const storedUserJson = localStorage.getItem("userId");
    const storedUser = storedUserJson ? JSON.parse(storedUserJson) : {};
    const userId = storedUser.phone || storedUser.uid; 
    
    useEffect(() => {
        const fetchCart = async () => {
            if (userId) {
                try {
                    const cartCollectionRef = collection(db, "users", userId, "cart");
                    const firestoreCart = (await getDocs(cartCollectionRef)).docs.map(doc => ({ 
                        ...doc.data(),
                        variantId: doc.id,
                    }));
                    setCart(firestoreCart);
                } catch (error) { 
                    console.error("Error fetching cart from Firestore:", error); 
                }
            } else {
                const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
                setCart(guestCart);
            }
        };
        fetchCart();
    }, [userId]);

    const handleAddToCart = async (product, variant) => {
        if (!variant?.id) return console.error("Invalid variant passed to cart.");
        const cartItemId = variant.id;

        if (!userId) {
            const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
            const existingIndex = guestCart.findIndex(item => item.variantId === cartItemId);
            
            let newGuestCart;

            if (existingIndex > -1) {
                guestCart[existingIndex].quantity += 1;
                newGuestCart = [...guestCart];
            } else {
                newGuestCart = [...guestCart, {
                    productId: product.id,
                    title: product?.title || product?.name || " ",
                    variantId: variant.id,
                    unit: variant.size || variant.weight || " ",
                    price: variant.price || variant.salePrice || 0,
                    image: product.image || product.gallery?.[0] || "/placeholder.png",
                    quantity: 1,
                }];
            }

            localStorage.setItem("guestCart", JSON.stringify(newGuestCart));
            setCart(newGuestCart);
            window.location.reload();
            return;
        }

        const existingItem = cart.find(item => item.variantId === cartItemId);
        let newCart;
        let itemToSave;

        if (existingItem) {
            itemToSave = { ...existingItem, quantity: existingItem.quantity + 1 };
            newCart = cart.map(item => item.variantId === cartItemId ? itemToSave : item);
        } else {
            itemToSave = {
                productId: product.id,
                title: product?.title || product?.name || "",
                unit: variant.size || variant.weight || " ",
                price: variant.price || variant.salePrice || 0,
                image: product.image || product.gallery?.[0] || "/placeholder.png",
                quantity: 1,
            };
            newCart = [...cart, itemToSave];
        }

        setCart(newCart);

        try {
            const cartRef = doc(db, "users", userId, "cart", cartItemId);
            await setDoc(cartRef, {
                ...itemToSave,
                quantity: itemToSave.quantity,
            });
            window.location.reload();
        } catch (error) {
            console.error("Error saving to Firestore:", error);
        }
    };

    const handleRemoveFromCart = async (product, variant) => {
        if (!variant?.id) return;
        const cartItemId = variant.id;

        if (!userId) {
            let guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
            const existingItem = guestCart.find(item => item.variantId === cartItemId);
            if (!existingItem) return;

            if (existingItem.quantity === 1) {
                guestCart = guestCart.filter(item => item.variantId !== cartItemId);
            } else {
                guestCart = guestCart.map(item =>
                    item.variantId === cartItemId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }

            localStorage.setItem("guestCart", JSON.stringify(guestCart));
            setCart(guestCart);
            return;
        }

        const existingItem = cart.find(item => item.variantId === cartItemId);
        if (!existingItem) return;

        const cartRef = doc(db, "users", userId, "cart", cartItemId);
        let newCart;

        try {
            if (existingItem.quantity === 1) {
                newCart = cart.filter(item => item.variantId !== cartItemId);
                await deleteDoc(cartRef);
            } else {
                const updatedItem = { ...existingItem, quantity: existingItem.quantity - 1 };
                newCart = cart.map(item => item.variantId === cartItemId ? updatedItem : item);
                await updateDoc(cartRef, { quantity: updatedItem.quantity });
            }
            setCart(newCart);
            window.location.reload();
        } catch (error) { 
            console.error("Error removing from Firestore:", error); 
        }
    };

    return (
        <div className="overflow-x-hidden pt-14 lg:pt-0">
            <Hero />

            <div className="p-6 lg:p-8">

                <Products
                    category="spices-masala-blends"
                    title="Spices and Masala blends"
                    onAddToCart={handleAddToCart}
                    onRemoveFromCart={handleRemoveFromCart}
                    cart={cart}
                />

                <Poster staticBanners={[
                    { c_image: 'paan banner.jpg', title: 'Special Offer', slug: 'pan-corner' },
                    { c_image: 'festival banner.jpg', title: 'Limited Edition', slug: 'festival-treats' },
                    { c_image: '3.jpg', title: 'Limited Edition', slug: 'home-made' }
                ]} />

                <Products
                    category="snacks"
                    title="Snacks & Munchies"
                    onAddToCart={handleAddToCart}
                    onRemoveFromCart={handleRemoveFromCart}
                    cart={cart}
                />

                <Products
                    category="ready-to-cook"
                    title="Ready To cook"
                    onAddToCart={handleAddToCart}
                    onRemoveFromCart={handleRemoveFromCart}
                    cart={cart}
                />

                <Poster
                    staticBanners={[
                        { c_image: '4.jpg', title: 'Mega Sale', slug: 'hampers' },
                        { c_image: '5.jpg', title: 'New Arrival', slug: 'daily-essentials' },
                        { c_image: '6.jpg', title: 'New Arrival', slug: 'biscuits-cookies' }
                    ]}
                />

                <Products
                    category="breakfast"
                    title="Breakfast"
                    onAddToCart={handleAddToCart}
                    onRemoveFromCart={handleRemoveFromCart}
                    cart={cart}
                />

                <Products
                    category="daily-essentials"
                    title="Daily Essentials"
                    onAddToCart={handleAddToCart}
                    onRemoveFromCart={handleRemoveFromCart}
                    cart={cart}
                />

            </div>
        </div>
    );
};

export default HomePage;
