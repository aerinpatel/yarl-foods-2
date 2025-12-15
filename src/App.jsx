// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import { CurrencyProvider } from './components/CurrencyContext';
import Collection from "./components/Collection";

const App = () => {
  return (
    <Router>
       <CurrencyProvider>
      <MainLayout />
      </CurrencyProvider>
    </Router>
  );
};

export default App;
