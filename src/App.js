import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home/Home.js";
import Store from "./Components/Store/Store.js";
import ProductDetails from "./Components/Product/ProductDetails.js";
import Contact from "./Components/Contact/Contact.js";
import Checkout from "./Components/Checkout/Checkout.js";
import NotFound from "./Components/NotFound/NotFound.js";
import Cart from "./Components/Cart/Cart.js";
import CartContextProvider from "./Store/CartContextProvider.js";
import ToastProvider from "./Store/ToastProvider.js";
import Nav from "./Components/Layout/Header/Nav.js";
import Footer from "./Components/Layout/Footer/Footer.js";
import ScrollToTop from "./Components/Layout/ScrollToTop.js";
import BackToTop from "./Components/UI/BackToTop.js";

function App() {
  return (
    <CartContextProvider>
      <ToastProvider>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ScrollToTop />
        <Cart />
        <Nav />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/product/:productId" element={<ProductDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </ToastProvider>
    </CartContextProvider>
  );
}

export default App;
