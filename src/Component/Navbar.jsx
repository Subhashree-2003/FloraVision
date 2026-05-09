import React from "react";
import "./Navbar.css";
import { FiSearch } from "react-icons/fi";
import { RiShoppingBagLine } from "react-icons/ri";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import plant1 from "../assets/Images/plant1.png";





const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src= {plant1} alt="logo" className="nav-logo-img"/>
        <h2 className="nav-logo-text">FloraVision<span>.</span></h2>
      </div>
      <ul className="nav-menu">
        <li>Home</li>
        <li>Plants Type ▾</li>
        <li>More</li>
        <li>Contact</li>
      </ul>
      <div className="nav-right">
        <FiSearch className="nav-icon" />
        <RiShoppingBagLine className="nav-icon" />
        <HiOutlineMenuAlt3 className="nav-icon menu-icon" />
      </div>

    </nav>
  );
};

export default Navbar;