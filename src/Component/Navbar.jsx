import React from "react";
import "./Navbar.css";
import { FiSearch } from "react-icons/fi";
import { RiShoppingBagLine } from "react-icons/ri";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

const Navbar = () => {
  return (
    <nav className="navbar">
      
      {/* LEFT LOGO */}
      <div className="nav-left">
        <img 
          src="/src/assets/Images/plant 1.png" 
          alt="logo" 
          className="nav-logo-img"
        />
        <h2 className="nav-logo-text">FloraVision<span>.</span></h2>
      </div>

      {/* CENTER MENU */}
      <ul className="nav-menu">
        <li>Home</li>
        <li>Plants Type ▾</li>
        <li>More</li>
        <li>Contact</li>
      </ul>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        
        {/* Profile Badge */}
     

        <FiSearch className="nav-icon" />
        <RiShoppingBagLine className="nav-icon" />
        <HiOutlineMenuAlt3 className="nav-icon menu-icon" />
      </div>

    </nav>
  );
};

export default Navbar;