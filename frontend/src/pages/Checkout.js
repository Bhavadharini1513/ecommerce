import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Checkout = () => {
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/orders', { shippingAddress });
      alert('Order placed successfully');
      navigate('/orders');
    } catch (err) {
      alert('Failed to place order');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <h4>Shipping Address</h4>
        <div className="mb-3">
          <label>Street</label>
          <input type="text" className="form-control" name="street" value={shippingAddress.street} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>City</label>
          <input type="text" className="form-control" name="city" value={shippingAddress.city} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>State</label>
          <input type="text" className="form-control" name="state" value={shippingAddress.state} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Zip Code</label>
          <input type="text" className="form-control" name="zipCode" value={shippingAddress.zipCode} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Country</label>
          <input type="text" className="form-control" name="country" value={shippingAddress.country} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-primary">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
