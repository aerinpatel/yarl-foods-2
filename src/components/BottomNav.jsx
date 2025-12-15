import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiUser,
  FiShoppingCart,
  FiGrid
} from "react-icons/fi";
import LoginModal from "./LoginModal";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";


// --- Mobile Static Search Bar (TOP) ---
const MobileSearchBar = ({ productSuggestions = [] }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [inputValue, setInputValue] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const staticPlaceholders = [
    "Search for butter",
    "Search for fresh milk",
    "Search for sugar",
    "Search for egg",
    "Search for daily bread",
  ];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setPlaceholderIndex((i) => (i + 1) % staticPlaceholders.length),
      3000
    );
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (inputValue.length > 2) {
      setFilteredSuggestions(
        productSuggestions
          .filter((p) => p.toLowerCase().includes(inputValue.toLowerCase()))
          .slice(0, 7)
      );
    } else {
      setFilteredSuggestions([]);
    }
  }, [inputValue, productSuggestions]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = inputValue.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setInputValue("");
  };

  const handleSuggestionClick = (text) => {
    navigate(`/search?q=${encodeURIComponent(text)}`);
    setInputValue("");
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 px-4 py-2 z-[9999] lg:hidden shadow-md">
      <form onSubmit={handleSearchSubmit} className="relative">

        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

        {/* 🔥 Updated Input Styling */}
        <input
          ref={inputRef}
          type="search"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full pl-10 pr-3 py-2 border border-black rounded-lg 
                     focus:outline-none focus:border-[#FF6B21] 
                     transition-colors duration-200 text-sm"
          placeholder={staticPlaceholders[placeholderIndex]}
        />

        {filteredSuggestions.length > 0 && (
          <div className="absolute left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg max-h-40 overflow-y-auto z-40">
            {filteredSuggestions.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSuggestionClick(s)}
                className="w-full px-4 py-2 flex items-center gap-2 text-sm hover:bg-gray-100 text-left"
              >
                <FiSearch className="text-gray-400" /> {s}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};


// --- BottomNav Component (UPDATED) ---
const BottomNav = ({ onCategoryOpen }) => {
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [productSuggestions, setProductSuggestions] = useState([]);

  const userIdStorage = localStorage.getItem("userId");

  const calculateAndSetCartCount = async () => {
    const storedUser = localStorage.getItem("userId");
    const userId = storedUser
      ? JSON.parse(storedUser).uid || JSON.parse(storedUser).phone
      : null;

    let total = 0;

    if (userId) {
      const ref = collection(db, "users", userId, "cart");
      const snap = await getDocs(ref);
      total = snap.docs.reduce(
        (acc, d) => acc + (d.data().quantity || 1),
        0
      );
    } else {
      const guest = JSON.parse(localStorage.getItem("guestCart") || "[]");
      total = guest.reduce((a, b) => a + (b.quantity || 1), 0);
    }

    setCartCount(total);
  };

  useEffect(() => {
    if (userIdStorage) setUser(JSON.parse(userIdStorage));

    const loadSuggestions = async () => {
      try {
        const productsRef = collection(db, "yralfoods");
        const snap = await getDocs(productsRef);
        const titles = snap.docs.map((d) => d.data().title).filter(Boolean);
        setProductSuggestions([...new Set(titles)]);
      } catch {
        setProductSuggestions(["Butter", "Milk", "Sugar", "Egg", "Bread"]);
      }
    };

    loadSuggestions();
    calculateAndSetCartCount();
  }, []);

  const handleUserClick = () => {
    if (!user) return setIsLoginModalOpen(true);
    navigate("/account");
  };

  const handleCategoryClick = () => {
    if (onCategoryOpen) onCategoryOpen();
  };

  const navItems = [
    {
      href: "/",
      icon: (props) => (
        <img
          src="/logo.png"
          alt="Home"
          className={`h-6 w-6 object-contain ${props.className || ""}`}
        />
      ),
      label: "Home",
    },
    { href: "#", icon: FiGrid, label: "Category", action: handleCategoryClick },
    { href: "/cart", icon: FiShoppingCart, label: "Cart", badge: cartCount },
    {
      href: user ? "/account" : "#",
      icon: FiUser,
      label: user ? user.firstName : "User",
      action: handleUserClick,
    },
  ];

  return (
    <>
      {/* STATIC MOBILE SEARCH BAR AT TOP */}
      <MobileSearchBar productSuggestions={productSuggestions} />

      {/* BOTTOM NAV - ALWAYS VISIBLE */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-inner z-[80] lg:hidden">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item, idx) => {
            const isActive = item.action
              ? false
              : location.pathname === item.href;

            const NavIcon = item.icon;
            const Component = item.href === "#" ? "button" : Link;
            const props = item.action
              ? { onClick: item.action }
              : { to: item.href };

            return (
              <Component
                key={idx}
                {...props}
                className={`flex flex-col items-center ${
                  isActive ? "text-lime-600" : "text-gray-600"
                }`}
              >
                <div className="relative">
                  <NavIcon className="h-5 w-5" />
                  {item.badge > 0 && (
                    <span className="absolute -top-2 -right-3 bg-lime-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] mt-1">{item.label}</span>
              </Component>
            );
          })}
        </div>
      </nav>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={(u) => {
          localStorage.setItem("userId", JSON.stringify(u));
          setUser(u);
          setIsLoginModalOpen(false);
          navigate("/");
        }}
      />
    </>
  );
};

export default BottomNav;
