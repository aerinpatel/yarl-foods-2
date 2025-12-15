import React, { useState, useEffect, useContext, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiShoppingCart, FiChevronDown, FiMenu } from "react-icons/fi";
import AnimatedSearchPlaceholder from "./AnimatedSearchPlaceholder";
import LoginModal from "./LoginModal";
import logoImage from "/logo.png";
import { db } from "../firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { CurrencyContext } from "./CurrencyContext";

const Header = ({ onMenuClick }) => {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [_isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  const [searchSuggestions, setSearchSuggestions] = useState([]);

  const { currency, setCurrency, setCountry, cartRefreshKey } =
    useContext(CurrencyContext);

  const navigate = useNavigate();
  const userIdStorage = localStorage.getItem("userId");
  const currencyRef = useRef(null);

  const currencySymbols = {
    USD: "$",
    INR: "₹",
    GBP: "£",
    EUR: "€",
    AUD: "A$",
    CAD: "C$",
    NLD: "€",
  };

  // Fetch Search Suggestions
  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const productsRef = collection(db, "yralfoods");
        const snapshot = await getDocs(productsRef);

        const titles = snapshot.docs
          .map((doc) => doc.data().title)
          .filter((title) => title && title.length > 2);

        setSearchSuggestions([...new Set(titles)]);
      } catch (error) {
        console.error("Error fetching search suggestions:", error);
      }
    };

    if (searchSuggestions.length === 0) {
      fetchSuggestions();
    }
  }, [searchSuggestions.length]);

  // Load user
  useEffect(() => {
    const fetchUserData = async (id) => {
      try {
        const userDocRef = doc(db, "users", id);
        const userSnap = await getDoc(userDocRef);
        if (userSnap.exists()) {
          const userData = userSnap.data();
          const fullUser = {
            uid: id,
            ...userData,
            name:
              userData.fullName ||
              `${userData.firstName || ""} ${userData.lastName || ""}`,
          };
          localStorage.setItem("userId", JSON.stringify(fullUser));
          setUser(fullUser);
        } else {
          localStorage.removeItem("userId");
          setUser(null);
        }
      } catch (error) {
        console.error("Error fetching user data for header:", error);
      }
    };

    if (userIdStorage) {
      const userFromStorage = JSON.parse(userIdStorage);
      const id = userFromStorage.uid || userFromStorage.phone;

      if (id) {
        if (userFromStorage.firstName) {
          setUser(userFromStorage);
        } else {
          fetchUserData(id);
        }
      }
    }
  }, [userIdStorage]);

  // Fetch cart count
  useEffect(() => {
    const fetchCartCount = async () => {
      const storedUser = localStorage.getItem("userId");
      const userId = storedUser
        ? JSON.parse(storedUser).uid || JSON.parse(storedUser).phone
        : null;

      if (userId) {
        try {
          const cartRef = collection(db, "users", userId, "cart");
          const snapshot = await getDocs(cartRef);

          const total = snapshot.docs.reduce((acc, doc) => {
            const data = doc.data();
            return acc + (Number(data.quantity) || 1);
          }, 0);
          setCartCount(total);
        } catch (error) {
          console.error("Error fetching cart count:", error);
        }
      } else {
        const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");
        const total = guestCart.reduce(
          (acc, item) => acc + (item.quantity || 1),
          0
        );
        setCartCount(total);
      }
    };
    fetchCartCount();
  }, [userIdStorage, cartRefreshKey]);

  const handleLoginSuccess = (userData) => {
    console.log("✅ Login success:", userData);

    const fullUser = {
      ...userData,
      uid: userData.uid || userData.phone,
    };
    localStorage.setItem("userId", JSON.stringify(fullUser));

    setUser(fullUser);
    setIsLoginModalOpen(false);
    navigate("/account");
  };

  const handleUserClick = () => {
    if (user) {
      navigate("/account");
    } else {
      setIsLoginModalOpen(true);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target)) {
        setIsCurrencyOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const handleSearch = (query) => {
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      {/* 🔥 Header is hidden on mobile, visible only on md+ */}
      <header className="bg-white font-[Inter] sticky top-0 z-50 border-b border-gray-200 hidden md:block">
        <div className="px-4 lg:px-8">
          <div className="relative flex items-center justify-between h-20">
            {/* Left: brand text */}
            <div className="flex items-center">

              <Link to="/" className="flex items-center">
                <img src={logoImage} alt="Yral Foods Logo" className="h-10 w-auto" />
                <span className="ml-2 text-2xl sm:text-3xl lg:text-4xl font-['poppins']  font-semibold text-gray-800 text-gray-900">
                  Yral Foods
                </span>
              </Link>
            </div>

            {/* Center: search bar (desktop) */}
            <div className="hidden lg:block flex-1 max-w-xl px-6">
              <AnimatedSearchPlaceholder
                onSearch={handleSearch}
                suggestions={searchSuggestions}
              />
            </div>

            {/* Right: currency, user, cart */}
            <div className="flex items-center space-x-5">
              {/* Currency dropdown */}
              <div className="relative" ref={currencyRef}>
                <button
                  onClick={() => setIsCurrencyOpen((v) => !v)}
                  className="flex text-gray-600 text-sm items-center space-x-2"
                >
                  <span className="font-semibold text-base">
                    {currency}{" "}
                    <span className="text-sm">
                      ({currencySymbols[currency] || ""})
                    </span>
                  </span>
                  <FiChevronDown className="h-4 w-4 text-gray-500" />
                </button>

                {isCurrencyOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <ul className="py-1">
                      {[
                        { country: "United States", currency: "USD" },
                        { country: "India", currency: "INR" },
                        { country: "United Kingdom", currency: "GBP" },
                        { country: "Australia", currency: "AUD" },
                        { country: "Canada", currency: "CAD" },
                        { country: "Eurozone", currency: "EUR" },
                        { country: "Netherlands", currency: "EUR" },
                      ].map((opt) => (
                        <li key={opt.country + opt.currency}>
                          <button
                            onClick={() => {
                              setCountry(opt.country);
                              setCurrency(opt.currency);
                              setIsCurrencyOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#FF6B21]"
                          >
                            <div className="flex justify-between items-center">
                              <span>{opt.country}</span>
                              <span className="font-semibold">
                                {opt.currency}
                              </span>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 👤 Login / Account */}
              <button
                onClick={handleUserClick}
                className="flex items-center text-gray-600 hover:text-[#FF6B21]"
              >
                <FiUser className="h-6 w-6" />
                {user && (
                  <span className="ml-1 font-[Inter] font-semibold text-sm">
                    {user.firstName || user.phone || "User"}
                  </span>
                )}
              </button>

              {/* 🛒 Cart */}
              <div className="relative">
                <Link
                  to="/cart"
                  className="text-gray-600 hover:text-[#FF6B21]"
                  aria-label="Cart"
                >
                  <FiShoppingCart className="h-6 w-6" />
                </Link>
                {cartCount > 0 && (
                  <span className="absolute -top-3 -right-2 bg-red-500 text-white rounded-full px-1.5 text-xs">
                    {cartCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
};

export default Header;
