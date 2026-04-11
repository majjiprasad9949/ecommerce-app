import React from 'react';
import '../styles/Cart.css';

function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />

      <div className="cart-item-info">
        <h4>{item.title}</h4>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
      </div>

      <div className="cart-item-quantity">
        <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>−</button>
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
          min="1"
        />
        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
      </div>

      <div className="cart-item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </div>

      <button
        className="cart-item-remove"
        onClick={() => onRemove(item.id)}
      >
        🗑️
      </button>
    </div>
  );
}

export default CartItem;
