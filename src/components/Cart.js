import React from 'react';
import CartItem from './CartItem';
import '../styles/Cart.css';

function Cart({ cartItems, onRemoveItem, onUpdateQuantity, total }) {
  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h3>Your Cart is Empty</h3>
          <p>Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2 className="cart-title">Shopping Cart</h2>
      <div className="cart-items">
        {cartItems.map(item => (
          <CartItem
            key={item.id}
            item={item}
            onRemove={onRemoveItem}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping:</span>
          <span>Free</span>
        </div>
        <div className="summary-row">
          <span>Tax (estimated):</span>
          <span>${(total * 0.08).toFixed(2)}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>${(total * 1.08).toFixed(2)}</span>
        </div>
        <button className="btn-checkout">💳 Proceed to Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
