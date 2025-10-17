

import React, { useContext, useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { StoreContext } from '../../Context/StoreContext';

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // mobile toggle
  const { getTotalCartAmount } = useContext(StoreContext);

  const handleMenuClick = (menuItem) => {
    setMenu(menuItem);
    setMobileMenuOpen(false); // close menu on click (mobile)
  };

  return (
    <div className="navbar">
      <Link to="/"><img className="logo" src={assets.logo} alt="logo" /></Link>

      {/* Desktop / Tablet Menu */}
      <ul className={`navbar-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <li>
          <Link to="/" onClick={() => handleMenuClick('home')} className={menu === 'home' ? 'active' : ''}>home</Link>
        </li>
        <li>
          <a href="#explore-menu" onClick={() => handleMenuClick('menu')} className={menu === 'menu' ? 'active' : ''}>menu</a>
        </li>
        <li>
          <a href="#app-download" onClick={() => handleMenuClick('mob-app')} className={menu === 'mob-app' ? 'active' : ''}>mobile app</a>
        </li>
        <li>
          <a href="#footer" onClick={() => handleMenuClick('contact')} className={menu === 'contact' ? 'active' : ''}>contact us</a>
        </li>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="search" />
        <Link to="/cart" className="navbar-search-icon">
          <img className="basket" src={assets.basket_icon} alt="cart" />
          <div className={getTotalCartAmount() > 0 ? 'dot' : ''}></div>
        </Link>
        <button onClick={() => setShowLogin(true)}>sign in</button>

        {/* Hamburger Menu */}
        <div className={`hamburger ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
