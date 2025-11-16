import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders').then(res => setOrders(res.data));
  }, []);

  return (
    <div className="container mt-5">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map(order => (
          <div key={order._id} className="card mb-3">
            <div className="card-body">
              <h5>Order #{order._id}</h5>
              <p>Total: ${order.totalAmount}</p>
              <p>Status: {order.status}</p>
              <ul>
                {order.items.map(item => (
                  <li key={item.product._id}>{item.product.name} x {item.quantity} - ${item.price * item.quantity}</li>
                ))}
              </ul>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
