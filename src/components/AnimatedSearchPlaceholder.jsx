import React, { useState, useRef, useEffect } from "react";
import { Search, Loader } from "lucide-react";

/**
 * Animated Search Input with Live Suggestions Dropdown.
 * * @param {function} onSearch - Function to call when user submits or clicks a suggestion.
 * @param {string[]} suggestions - Array of product titles fetched from the database.
 */
const AnimatedSearchPlaceholder = ({ onSearch, suggestions = [] }) => {
    // Input state
    const [searchTerm, setSearchTerm] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    
    // Dropdown state and focus management
    const [filteredSuggestions, setFilteredSuggestions] = useState([]);
    const wrapperRef = useRef(null);

    // 1. Filter Suggestions whenever searchTerm or suggestions list changes
    useEffect(() => {
        if (searchTerm.length > 2) {
            const filtered = suggestions
                .filter(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
                .slice(0, 7); // Limit the visible suggestions
            setFilteredSuggestions(filtered);
        } else {
            setFilteredSuggestions([]);
        }
    }, [searchTerm, suggestions]);


    // 2. Handle Search Submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // Only trigger search if a non-empty term exists
        if (searchTerm.trim()) {
            onSearch(searchTerm.trim());
            // Clear suggestions after search
            setFilteredSuggestions([]);
            setIsFocused(false);
        }
    };
    
    // 3. Handle Suggestion Click
    const handleSuggestionClick = (suggestion) => {
        setSearchTerm(suggestion);
        onSearch(suggestion);
        setIsFocused(false);
        setFilteredSuggestions([]);
    };
    
    // 4. Handle click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsFocused(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    return (
        <div className="relative w-full" ref={wrapperRef}>
            <form onSubmit={handleSubmit} className="flex items-center w-full">
                <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    placeholder="Search for groceries and products..."
                    className="w-full h-10 border border-gray-300 rounded-full py-2 pl-4 pr-10 text-sm text-gray-700 focus:outline-none focus:border-[#FF6B21] transition-all duration-200"
                    aria-label="Search for products"
                />
                <button
                    type="submit"
                    aria-label="Submit Search"
                    className="absolute right-0 top-0 h-full w-10 text-gray-500 hover:text-[#FF6B21] flex items-center justify-center"
                >
                    <Search className="h-5 w-5" />
                </button>
            </form>
            
            {/* 💡 Search Suggestions Dropdown */}
            {(isFocused && filteredSuggestions.length > 0) && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl z-40 max-h-60 overflow-y-auto">
                    <ul className="py-1">
                        {filteredSuggestions.map((suggestion, index) => (
                            <li key={index}>
                                <button
                                    onClick={() => handleSuggestionClick(suggestion)}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-orange-50 flex items-center gap-3"
                                >
                                    <Search className="h-4 w-4 text-gray-400" />
                                    <span>{suggestion}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            
            {/* Optional: Show loading state if suggestions are being fetched, though handled in Header */}
            {isFocused && searchTerm.length > 2 && suggestions.length === 0 && (
                 <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-40 p-2 text-center text-sm text-gray-500">
                     {/* You might want a better check here, but this is a simple fallback */}
                     {/* <Loader className="h-4 w-4 animate-spin inline-block mr-2" /> Loading Suggestions... */}
                 </div>
            )}

        </div>
    );
};

export default AnimatedSearchPlaceholder;