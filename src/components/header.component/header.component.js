import React from 'react';
import './header.component.css';

const Header = () => {
  return (
    <div className="header-wrapper">
      <div className="header-inner">
      
        <div className="header-left">
          <div className="logo">
            <span className="logo-bold">Furniture</span>
            <span className="logo-normal">Store</span>
          </div>

          <div className="slogan">
            <span>The biggest choice on the web</span>
          </div>
        </div>

        <div className="header-right">
          <div className="top-links">
            <span className="link-item">Log in</span>
            <span className="link-item">Create an account</span>
            <span className="link-item">Check out</span>
          </div>

          <div className="cart-box">
            <span className="cart-icon-box">
              <span className="cart-icon"><img src='/imgs/shopping-cart.png' alt="cart"/></span>
            </span>

            <span className="cart-text">
              My cart: 0 item(s) — $0.00
            </span>
          </div>

          <div className="search-box">
            <span className="search-placeholder">Search store...</span>
            <span className="search-icon"><img src='/imgs/magnifying-glass.png' alt="search"/></span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Header;