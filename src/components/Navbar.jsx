import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { IoBagOutline } from "react-icons/io5";
import Menu_Icon from "../assets/menu_icon.png";
import { Link } from "react-router-dom";

const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("Home");

  const [menu_icon, setMenu_Icon] = useState(false);

  function hamburgerToggle() {
    setMenu_Icon(!menu_icon);
  }
  return (
    <header className="bg-[#10b981] shadow-md">
      <nav className=" h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <h1 className="text-white font-semibold text-2xl">
            E-<span className="text-red-800">COMMERCE</span>
          </h1>

          {/* Nav Links (hidden on mobile) */}
          <ul className="hidden md:flex items-center gap-8 uppercase text-white font-medium ">
            <li
              className={`cursor-pointer hover:text-red-200 transition ${
                menu === "Home" ? "border-b-2 border-white" : " "
              }`}
              onClick={() => setMenu("Home")}
            >
              Home
            </li>

           
            
                <li 
                  className={`cursor-pointer hover:text-red-200 transition ${
                    menu === "Product" ? "border-b-2 border-white" : " "
                  }`}
                  onClick={() => setMenu("Product")}
                >
                  <a href="#products">Product</a>
                </li>
             
          

            <li
              className={`cursor-pointer hover:text-red-200 transition ${
                menu === "Contact us" ? "border-b-2 border-white" : " "
              }`}
              onClick={() => setMenu("Contact us")}
            >
              contact us
            </li>
          </ul>

          {/* Right Side (icons + button) */}
          <div className="flex items-center gap-5 text-white text-xl">
            <CiSearch className="cursor-pointer hover:text-red-200 transition" />
           <Link to="/cart"> <IoBagOutline className="cursor-pointer hover:text-red-200 transition" /></Link>
            <button onClick={()=>setShowLogin(true)} className="bg-white text-[#10b981] px-4 py-1 rounded-full font-semibold text-sm hover:bg-gray-100 transition">
              Sign Up
            </button>
          </div>

          <img
            onClick={hamburgerToggle}
            className="w-6 md:hidden cursor-pointer"
            src={Menu_Icon}
            alt="icon"
          />
        </div>

        {menu_icon && (
          <div className="fixed top-16  bg-[#10b981]  left-0 h-screen w-[250px]  text-white px-4 py-2 space-y-2 uppercase font-medium">

            {/* Top row with title + close button */}

            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">
                  Menu
                </h2>

                <button onClick={()=>setMenu_Icon(false)}>X</button>

            </div>
            <p className="cursor-pointer hover:text-red-200">Home</p>
            <p className="cursor-pointer hover:text-red-200">Product</p>
            <p className="cursor-pointer hover:text-red-200">Contact Us</p>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
