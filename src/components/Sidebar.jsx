import React, { useState, useEffect, useRef, useMemo } from "react";
import { FiChevronDown } from "react-icons/fi";
import * as GiIcons from "react-icons/gi";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import logoImage from "/logo.png";

const Sidebar = ({ isOpen }) => {
    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [activeIndex, setActiveIndex] = useState(null);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [flyoutStyle, setFlyoutStyle] = useState({});
    const scrollContainerRef = useRef(null);

    // Slug generation utility function
    const generateSlug = (text) =>
        text
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "");

    // 🚀 OPTIMIZATION: Stale-While-Revalidate (SWR) Caching
    useEffect(() => {
        const CACHE_VALIDITY = 3600000; // 1 hour validity

        const fetchData = async () => {
            const cacheKey = "sidebar_categories_v1";
            const cachedData = localStorage.getItem(cacheKey);
            let isCacheStale = true;

            // --- 1. Check Cache & Serve Immediately (Stale) ---
            if (cachedData) {
                try {
                    const { categoriesData, subCategoriesData, timestamp } = JSON.parse(cachedData);
                    
                    // Show cached data immediately for instant loading
                    setCategories(categoriesData);
                    setSubCategories(subCategoriesData);

                    if (Date.now() - timestamp < CACHE_VALIDITY) {
                        isCacheStale = false; // Cache is fresh, skip revalidation
                        return; // Exit if cache is fresh
                    }
                } catch (e) {
                    console.warn("Sidebar cache parse error, performing full fetch.");
                    localStorage.removeItem(cacheKey);
                }
            }

            // --- 2. Firebase Fetch (Revalidate) ---
            // Runs if cache is stale or missing
            if (isCacheStale) {
                try {
                    const [categorySnap, subCategorySnap] = await Promise.all([
                        getDocs(collection(db, "categories")),
                        getDocs(collection(db, "sub_categories")),
                    ]);

                    const categoriesData = categorySnap.docs.map((doc) => {
                        const cat = { id: doc.id, ...doc.data() };
                        cat.slug = cat.slug || generateSlug(cat.name || cat.title || "category");
                        return cat;
                    });

                    const subCategoriesData = subCategorySnap.docs.map((doc) => {
                        const sub = { id: doc.id, ...doc.data() };
                        sub.slug = sub.slug || generateSlug(sub.name || sub.title || "sub-category");
                        return sub;
                    });

                    // Update State with new data
                    setCategories(categoriesData);
                    setSubCategories(subCategoriesData);

                    // Cache the new data
                    localStorage.setItem(cacheKey, JSON.stringify({
                        categoriesData,
                        subCategoriesData,
                        timestamp: Date.now()
                    }));

                } catch (error) {
                    console.error("Error fetching sidebar data:", error);
                }
            }
        };

        fetchData();
    }, []); // <-- FIXED: Empty dependency array ensures it runs only once on mount.

    // Memoize the subcategory map (Efficient lookup)
    const subCategoryMap = useMemo(() => {
        return subCategories.reduce((acc, sub) => {
            const parentId = sub.p_categories;
            if (!parentId) return acc;

            if (!acc.has(parentId)) {
                acc.set(parentId, []);
            }
            acc.get(parentId).push(sub);
            return acc;
        }, new Map());
    }, [subCategories]);

    // Get subcategories (This is now instant)
    const getSubCategories = (categoryId) => {
        return subCategoryMap.get(categoryId) || [];
    };

    // Memoize the filtered category list (Efficient filtering/reversing)
    const visibleCategories = useMemo(() => {
        const excludedSlugs = ['pan-corner', 'hampers', 'festival-treats'];
        return categories
            .filter((cat) => !excludedSlugs.includes(cat.slug))
            .slice()
            .reverse();
    }, [categories]);

    const handleMobileToggle = (index) => {
        // ... (rest of the component logic) ...
        setActiveIndex(activeIndex === index ? null : index);
    };

    // Robust flyout positioning
    const handleMouseEnter = (index, event) => {
        setHoveredIndex(index);
        if (scrollContainerRef.current) {
            const sidebarRect = scrollContainerRef.current.closest('aside').getBoundingClientRect();
            const itemRect = event.currentTarget.getBoundingClientRect();
            const top = itemRect.top - sidebarRect.top;

            setFlyoutStyle({
                top: `${top}px`,
                left: "100%",
                minHeight: `${itemRect.height}px`,
            });
        }
    };

    const handleMouseLeave = () => {
        setHoveredIndex(null);
    };

    // Render icon or image
    const renderIcon = (iconOrUrl) => {
        if (!iconOrUrl) return null;
        if (iconOrUrl.startsWith("Gi") && GiIcons[iconOrUrl]) {
            const IconComp = GiIcons[iconOrUrl];
            return <IconComp className="text-4xl mb-2" />;
        }
        return <img src={iconOrUrl} alt="category" className="h-8 w-8 object-cover mx-auto mb-2" />;
    };

    // Logo component
    const Logo = () => (
        <a href="/" className="flex items-center shrink-0">
            <img src={logoImage} alt="Yral Foods Logo" className="h-10 w-auto ml-0 md:ml-13" />
            <span className="ml-2 text-2xl sm:text-3xl lg:text-4xl font-['poppins']  font-semibold text-gray-800 tracking-tight">Yral Foods</span>
        </a>
    );

    return (
        <aside
  onMouseLeave={handleMouseLeave}
  className={` font-[poppins] fixed top-0 left-0 h-screen w-70 bg-white border-r border-white z-[9999]
              transform transition-transform duration-300 ease-in-out 
              pt-15 md:pt-0
              ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
  aria-label="Sidebar"
>
            <div className="sidebar-header py-5 px-6 flex justify-center border-b border-orange-100">
                <Logo />
            </div>

            <div ref={scrollContainerRef} className="h-[calc(100%-89px)] overflow-y-auto">
                <nav>
                    <ul>
                        {visibleCategories.map((category) => {
                            const originalIndex = categories.findIndex((cat) => cat.id === category.id);
                            const isMobileAccordionOpen = activeIndex === originalIndex;
                            const subs = getSubCategories(category.id); // This is instant
                            const catTitle = category.title || category.name || "Untitled";
                            const catImage = category.c_image || category.Image || "";

                            return (
                                <li
                                    key={category.id}
                                    onMouseEnter={(e) => handleMouseEnter(originalIndex, e)}
                                    className="border-b border-orange-100"
                                >
                                    <div
                                        onClick={() => handleMobileToggle(originalIndex)}
                                        className="flex flex-col items-center justify-center p-4 text-center text-gray-700 font-medium cursor-pointer hover:bg-orange-50 hover:text-[#FF6B21] transition-all duration-200"
                                    >
                                        <div className="transition-colors duration-200">{renderIcon(catImage)}</div>
                                        <div className="flex items-center font-[Poppins]">
                                            <span>{catTitle}</span>
                                            <FiChevronDown
                                                className={`ml-2 h-5 w-5 transform transition-transform duration-300 md:hidden ${isMobileAccordionOpen ? "rotate-180" : "rotate-0"
                                                    }`}
                                            />
                                        </div>
                                    </div>

                                    {/* Mobile Accordion */}
                                    <div
                                        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden bg-orange-50 ${isMobileAccordionOpen ? "max-h-48" : "max-h-0"
                                            }`}
                                    >
                                        <ul className="py-2">
                                            {subs.map((sub) => (
                                                <li key={sub.id}>
                                                    <a
                                                        href={`/category/${category.slug}/sub/${sub.slug}`}
                                                        className="block py-2 px-6 text-sm font-[Inter] text-gray-700 hover:text-[#FF6B21] font-medium"
                                                    >
                                                        {sub.name || sub.title || "Untitled"}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>

            {/* Flyout (Desktop) */}
            {hoveredIndex !== null && categories[hoveredIndex] && (
                <div
                    style={flyoutStyle}
                    className="hidden md:block absolute w-56 bg-[#FDFEFC] border border-orange-100 rounded-md shadow-xl z-40"
                >
                    <div className="p-2">
                        <h4 className="font-bold font-[Inter] text-[#FF5023] px-3 py-2">
                            {categories[hoveredIndex].title || categories[hoveredIndex].name || "Untitled"}
                        </h4>
                        <ul>
                            {getSubCategories(categories[hoveredIndex].id).map((sub) => (
                                <li key={sub.id}>
                                    <a
                                        href={`/category/${categories[hoveredIndex].slug}/sub/${sub.slug}`}
                                        className="block px-3 py-2 text-sm font-[Inter] text-gray-600 rounded-md hover:bg-orange-50 hover:text-[#FF6B21]"
                                    >
                                        {sub.name || sub.title || "Untitled"}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;