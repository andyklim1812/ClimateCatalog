import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { makeVar } from '@apollo/client'
import ErrorBoundary from './Error/ErrorBoundary';
import { CartProvider } from "react-use-cart";
import { HelmetProvider } from 'react-helmet-async';


export const make_category = makeVar([1]);
export const make_subcategory = makeVar('');
export const make_oneproduct = makeVar('');
export const make_powerfilter = makeVar([]);
export const make_compressorfilter = makeVar([]);
export const make_pagination = makeVar([1]);
export const make_sum = makeVar([0,0]);


const helmetContext = {};



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  
  // <React.StrictMode>
  <BrowserRouter>
  <ErrorBoundary>
  <CartProvider>
  <HelmetProvider context={helmetContext}>
    <App />
    </HelmetProvider>
  </CartProvider>
  </ErrorBoundary>
  </BrowserRouter>
  // </React.StrictMode>
);


reportWebVitals();
