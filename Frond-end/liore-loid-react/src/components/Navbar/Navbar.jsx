import React, { useState, useEffect } from "react";
import { FaHeart, FaShoppingCart, FaUser, FaSearch, FaHome } from "react-icons/fa";
import "./Navbar.css";
import Logo from '../../assets/images/Logo.png';


export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // Smooth scroll detection with requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop Navbar */}
      <header className={`mainHeader ${isScrolled ? "scrolled" : ""}`}>
        <nav className="mainNav">
          {/* Left: Search */}
          <div className="navSection left">
            <div className={`searchWrapper ${showSearch ? "active" : ""}`}>
              <FaSearch
                className="searchIcon"
                onClick={() => setShowSearch((p) => !p)}
              />
              <input
                type="text"
                placeholder="Search..."
                className="searchInputDesktop"
              />
            </div>
          </div>

          {/* Center: Logo */}
          <div className="navSection center">
            <a href="/" className="navLogo">
              <img src={Logo} alt="Logo" />
            </a>
          </div>

          {/* Right: Icons */}
          <div className="navSection right">
            <button className="navIconBtn"><FaHeart /></button>
            <button className="navIconBtn"><FaShoppingCart /></button>
            <button className="navIconBtn"><FaUser /></button>
          </div>
        </nav>
      </header>

      {/* Mobile Navbar */}
      <nav className="mobileNav">
        <div className="navSection left">
          <button className="mobileNavItem" onClick={() => setShowSearch((p) => !p)}>
            <FaSearch /><span>Search</span>
          </button>
          <button className="mobileNavItem">
            <FaHeart /><span>Fav</span>
          </button>
        </div>

        <div className="mobileLogoItem">
          <a href="/"><FaHome /></a>
        </div>

        <div className="navSection right">
          <button className="mobileNavItem">
            <FaShoppingCart /><span>Cart</span>
          </button>
          <button className="mobileNavItem">
            <FaUser /><span>Account</span>
          </button>
        </div>
      </nav>
    </>
  );
}
