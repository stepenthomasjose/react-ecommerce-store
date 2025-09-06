import React, { useState } from "react";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import PlaceOrder from "./pages/PlaceOrder";
import Footer from "./components/Footer";
import Login from "./components/Login";
import FloatingCart from "./components/FloatingCart";

const App = () => {
  const [showLogin, setShowLogin] = useState(true);
  return (
    <>
    {
      showLogin ? <Login setShowLogin={setShowLogin}/> : <></>
    }
      <div>
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
        <FloatingCart/>
        <Footer />
      </div>
    </>
  );
};

export default App;
