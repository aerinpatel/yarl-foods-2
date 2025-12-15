import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaRegClock,
  FaRegUser,
  FaArrowRight,
  FaThumbtack,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';

/* ----------------- Global Styles for Fonts ----------------- */
const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&family=Poppins:wght@500;600&display=swap');

      .font-heading {
        font-family: 'Poppins', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600; /* Semibold */
      }

      .font-body {
        font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 400;
      }

      .font-highlight {
        font-family: 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600; /* Semibold */
      }
    `,
    }}
  />
);

// --- Expanded Data for Pagination ---
const allPosts = [
  // Page 1
  { id: 1, path: '/blog1', title: 'Elevate Your Space: The Art Of Stylish Furnishing!', date: '07 May 2024', author: 'admin', image: 'poster1.png', isPinned: true },
  { id: 2, path: '/blog2', title: 'Wardrobe Wonders: Unraveling The Enigma Of Fashion', date: '06 May 2024', author: 'admin', image: 'poster2.png', isFeatured: true, isPinned: true },
  { id: 3, path: '/blog3', title: 'The Art And Science Of Web Design: Trends, Tips, And Techniques', date: '20 Jun 2024', author: 'admin', image: 'poster3.png' },
  { id: 4, path: '/blog4', title: 'The Art Of Blogging: Mastering Your Voice And Audience Engagement', date: '20 Jun 2024', author: 'admin', image: 'poster2.png' },
  { id: 5, path: '/blog5', title: 'The Ultimate Guide To Black Friday: Tips, Deals, And Must-Have Items', date: '20 Jun 2024', author: 'admin', image: 'poster3.png' },
  { id: 6, path: '/blog6', title: 'How To Host A Magical Christmas Party: Tips And Ideas', date: '19 Jun 2024', author: 'admin', image: 'poster2.png' },
  { id: 7, path: '/blog7', title: 'DIY Home Decor Projects on a Budget', date: '18 Jun 2024', author: 'admin', image: 'poster1.png' },
  { id: 8, path: '/blog8', title: 'Sustainable Fashion: A Guide for the Conscious Consumer', date: '17 Jun 2024', author: 'admin', image: 'poster2.png' },
  { id: 9, path: '/blog9', title: 'UX vs UI: A Comprehensive Breakdown for Beginners', date: '16 Jun 2024', author: 'admin', image: 'poster3.png' },
  { id: 10, path: '/blog10', title: 'Content Monetization Strategies for Modern Bloggers', date: '15 Jun 2024', author: 'admin', image: 'poster1.png' },
  { id: 11, path: '/blog11', title: 'Navigating Holiday Shopping: A Stress-Free Guide', date: '14 Jun 2024', author: 'admin', image: 'poster2.png' },
  { id: 12, path: '/blog12', title: 'Festive Recipes to Delight Your Guests', date: '13 Jun 2024', author: 'admin', image: 'poster3.png' },
  // Page 2
  { id: 13, path: '/blog13', title: 'Minimalism in Interior Design: Less is More', date: '12 Jun 2024', author: 'admin', image: 'poster2.png' },
  { id: 14, path: '/blog14', title: 'The History of Couture: From Worth to Wang', date: '11 Jun 2024', author: 'admin', image: 'poster1.png' },
  { id: 15, path: '/blog15', title: 'The Power of White Space in Web Design', date: '10 Jun 2024', author: 'admin', image: 'poster3.png' },
  { id: 16, path: '/blog16', title: 'SEO for Bloggers: How to Rank Higher on Google', date: '09 Jun 2024', author: 'admin', image: 'poster1.png' },
  { id: 17, path: '/blog17', title: 'Cyber Monday Secrets: How to Get the Best Deals', date: '08 Jun 2024', author: 'admin', image: 'poster2.png' },
  { id: 18, path: '/blog18', title: 'Creating a Cozy Christmas Ambiance at Home', date: '07 Jun 2024', author: 'admin', image: 'poster3.png' },
];

// Reusable card component
const BlogCard = ({ post }) => (
  <div className="group">
    <div className="relative rounded-lg overflow-hidden shadow-lg">
      <Link to={post.path}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-56 object-cover cursor-pointer transition-transform duration-300 ease-in-out group-hover:scale-105"
        />
      </Link>

      {post.isPinned && (
        <div className="absolute top-3 right-3 bg-[#FE9D42] text-white p-2 rounded-sm shadow-md">
          <FaThumbtack size={16} />
        </div>
      )}

      {post.isFeatured && (
        <div className="absolute top-3 left-3 bg-[#FE9D42] text-white text-sm font-highlight px-3 py-1 rounded-sm shadow-md">
          Featured
        </div>
      )}
    </div>

    <div className="pt-6">
      <h3 className="text-xl text-gray-800 mb-4 leading-tight font-heading">
        <Link
          to={post.path}
          className="hover:text-[#FE9D42] cursor-pointer transition-colors duration-300"
        >
          {post.title}
        </Link>
      </h3>

      <div className="flex items-center text-sm text-gray-500 mb-5 space-x-4 font-body">
        <div className="flex items-center">
          <FaRegClock className="mr-2" />
          <span>{post.date}</span>
        </div>
        <div className="flex items-center">
          <FaRegUser className="mr-2" />
          <span>{post.author}</span>
        </div>
      </div>

      <Link
        to={post.path}
        className="inline-flex items-center cursor-pointer text-[#FE9D42] group-hover:text-[#E88B36] transition-colors duration-300 font-highlight"
      >
        Read More
        <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
      </Link>
    </div>
  </div>
);

// --- Pagination Component ---
const Pagination = ({ postsPerPage, totalPosts, paginate, currentPage }) => {
  const pageNumbers = [];
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const handlePrev = () => {
    if (currentPage > 1) {
      paginate(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      paginate(currentPage + 1);
    }
  };

  return (
    <nav className="mt-16 flex justify-center">
      <ul className="inline-flex items-center space-x-2 font-body">
        <li>
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="flex items-center justify-center cursor-pointer w-10 h-10 border border-gray-300 rounded-sm text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaChevronLeft />
          </button>
        </li>
        {pageNumbers.map((number) => (
          <li key={number}>
            <button
              onClick={() => paginate(number)}
              className={`flex items-center justify-center w-10 h-10 border rounded-sm transition-colors duration-200 
                ${
                  currentPage === number
                    ? 'bg-[#FE9D42] text-white border-[#FE9D42] font-highlight'
                    : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-50'
                }`}
            >
              {number}
            </button>
          </li>
        ))}
        <li>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="flex items-center justify-center cursor-pointer w-10 h-10 border border-gray-300 rounded-sm text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaChevronRight />
          </button>
        </li>
      </ul>
    </nav>
  );
};

// Main page component with pagination logic
const BlogPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  // Get current posts
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = allPosts.slice(indexOfFirstPost, indexOfLastPost);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="bg-gray-50 min-h-screen font-body">
      <GlobalStyles />

      {/* 🔶 mobile-only big padding-top before Blog heading */}
      <div className="container mx-auto px-4 pt-20 pb-12 md:pt-12">
        <h1 className="text-4xl md:text-5xl text-center text-gray-800 mb-12 font-heading">
          Blog
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {currentPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <Pagination
          postsPerPage={postsPerPage}
          totalPosts={allPosts.length}
          paginate={paginate}
          currentPage={currentPage}
        />
      </div>
    </div>
  );
};

export default BlogPage;
