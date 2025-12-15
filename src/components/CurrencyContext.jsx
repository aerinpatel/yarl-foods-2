import React, { createContext, useState, useEffect } from 'react';

export const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
    // Initialize from localStorage or default to USD
    const [currency, setCurrencyState] = useState(() => {
        return localStorage.getItem('selectedCurrency') || 'USD';
    });
    
    const [country, setCountryState] = useState(() => {
        return localStorage.getItem('selectedCountry') || 'United States';
    });
    
    const [cartRefreshKey, setCartRefreshKey] = useState(0);

    // Wrapper function to save currency to localStorage
    const setCurrency = (newCurrency) => {
        setCurrencyState(newCurrency);
        localStorage.setItem('selectedCurrency', newCurrency);
    };

    // Wrapper function to save country to localStorage
    const setCountry = (newCountry) => {
        setCountryState(newCountry);
        localStorage.setItem('selectedCountry', newCountry);
    };

    // Function to refresh cart count
    const refreshCart = () => {
        setCartRefreshKey(prev => prev + 1);
    };

    return (
        <CurrencyContext.Provider 
            value={{ 
                currency, 
                setCurrency, 
                country, 
                setCountry, 
                cartRefreshKey,
                refreshCart 
            }}
        >
            {children}
        </CurrencyContext.Provider>
    );
};