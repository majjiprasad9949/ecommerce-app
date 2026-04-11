import React from 'react';
import '../styles/Header.css';

function Header({ cartCount, onCartClick, cartOpen }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="logo">🛍️ ShopHub</h1>
          <p className="tagline">Your Online Store</p>
        </div>

        <button className="cart-button" onClick={onCartClick}>
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{cartCount}</span>
          <span className="cart-text">{cartOpen ? 'Close Cart' : 'Cart'}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
