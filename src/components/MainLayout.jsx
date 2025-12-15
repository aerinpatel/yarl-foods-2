import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import SubFooter from './SubFooter';

// Import page components
import HomePage from '../pages/HomePage';
import ProductDetailsPage from '../pages/ProductDetail';
import Products from '../pages/ProductsPage';
import BottomNav from './BottomNav';
import ShoppingCart from './Cart';
import SpecialProducts from './Collection';     // ✅ This is your COLLECTION PAGE
import Faq from './Faq';
import Contact from './Contact';
import About from './About';
import Terms from './Term';
import Privacy from './Privacy';
import Return from './Return';
import Login from './Login';
import Signup from './Signup';
import BlogPage from './Blog';
import Blog1 from './Blog1';
import CommentList from './Review';
import AccountPage from './AccountPage';
import Checkout from './CheckoutPage';
import Careers from './Careers';
import Delivery from './Delivery';
import Joining from './Joining';
import Vender from './Vender';
import PartnerSection from './Partner';
import DeliverableCountriesPage from './DeliverableCountrys';
import OffersPage from './Offer';
import SearchResults from './SearchResults';

const MainLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const [currency, setCurrency] = useState('INR');
  const [country, setCountry] = useState('India');

  // Show the sidebar only on the homepage and on category pages
  const showSidebar =
    location.pathname === '/' || location.pathname.startsWith('/category');
  const hideSidebar = !showSidebar;

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  // Prevent scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen]);

  return (
    <div className="bg-white min-h-screen">
      {/* HEADER */}
      <Navbar
        onMenuClick={toggleSidebar}
        hideSidebar={hideSidebar}
        currency={currency}
        setCurrency={setCurrency}
        country={country}
        setCountry={setCountry}
      />

      <div className="flex flex-col md:flex-row">
        {/* SIDEBAR */}
        {showSidebar && (
          <>
            <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

            {isSidebarOpen && (
              <div
                onClick={closeSidebar}
                className="lg:hidden fixed inset-0 bg-black/40 z-[5000]"
              />
            )}
          </>
        )}

        {/* MAIN CONTENT */}
        <main
          className={`flex-1 w-full overflow-hidden ${
            !hideSidebar ? 'md:ml-64' : ''
          }`}
        >
          <Routes>
            {/* SPECIAL FIX → This is the correct COLLECTION PAGE */}
            <Route
              path="/collection"
              element={<SpecialProducts currency={currency} />}
            />

            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product-details" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<ShoppingCart />} />

            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/term" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/return" element={<Return />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog1" element={<Blog1 />} />
            <Route path="/review" element={<CommentList />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/tracking-order" element={<Delivery />} />
            <Route path="/joining" element={<Joining />} />
            <Route path="/vender" element={<Vender />} />
            <Route path="/partner" element={<PartnerSection />} />
            <Route
              path="/deliverable-countries"
              element={<DeliverableCountriesPage />}
            />
            <Route path="/offers" element={<OffersPage />} />

            {/* Dynamic category/subcategory route */}
            <Route
              path="/category/:categorySlug/sub/:subcategorySlug"
              element={<SpecialProducts currency={currency} />}
            />
          </Routes>

          {/* FOOTERS */}
          <Footer />
          <SubFooter />

          {/* ✅ BottomNav: Category button will open Sidebar */}
          <BottomNav onCategoryOpen={() => setSidebarOpen(true)} />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
