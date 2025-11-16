import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', image: '', category: '', stock: '' });

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data));
  }, []);

  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', newProduct);
      setNewProduct({ name: '', description: '', price: '', image: '', category: '', stock: '' });
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      alert('Failed to add product');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Admin Panel</h2>
      <h3>Add Product</h3>
      <form onSubmit={addProduct}>
        <div className="mb-3">
          <label>Name</label>
          <input type="text" className="form-control" name="name" value={newProduct.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Description</label>
          <textarea className="form-control" name="description" value={newProduct.description} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Price</label>
          <input type="number" className="form-control" name="price" value={newProduct.price} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Image URL</label>
          <input type="text" className="form-control" name="image" value={newProduct.image} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Category</label>
          <input type="text" className="form-control" name="category" value={newProduct.category} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Stock</label>
          <input type="number" className="form-control" name="stock" value={newProduct.stock} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary">Add Product</button>
      </form>
      <h3 className="mt-5">Products</h3>
      <ul className="list-group">
        {products.map(product => (
          <li key={product._id} className="list-group-item">{product.name} - ${product.price}</li>
        ))}
      </ul>
    </div>
  );
};

export default Admin;
