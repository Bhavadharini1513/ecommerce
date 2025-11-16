import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Cart = () => {
  const [cart, setCart] = useState({ items: [] });

  useEffect(() => {
    api.get('/cart').then(res => setCart(res.data));
  }, []);

  const updateQuantity = async (productId, quantity) => {
    try {
      await api.patch(`/cart/${productId}`, { quantity });
      const res = await api.get('/cart');
      setCart(res.data);
    } catch (err) {
      alert('Failed to update quantity');
    }
  };

  const removeItem = async (productId) => {
    try {
      await api.delete(`/cart/${productId}`);
      const res = await api.get('/cart');
      setCart(res.data);
    } catch (err) {
      alert('Failed to remove item');
    }
  };

  const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="container mt-5">
      <h2>Cart</h2>
      {cart.items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.items.map(item => (
            <div key={item.product._id} className="card mb-3">
              <div className="card-body">
                <h5>{item.product.name}</h5>
                <p>${item.product.price} x {item.quantity} = ${item.product.price * item.quantity}</p>
                <input type="number" value={item.quantity} onChange={(e) => updateQuantity(item.product._id, e.target.value)} min="1" />
                <button className="btn btn-danger ms-2" onClick={() => removeItem(item.product._id)}>Remove</button>
              </div>
            </div>
          ))}
          <h4>Total: ${total}</h4>
          <Link to="/checkout" className="btn btn-success">Checkout</Link>
        </>
      )}
    </div>
  );
};

export default Cart;
