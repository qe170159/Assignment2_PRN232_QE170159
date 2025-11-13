import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { productAPI } from '../api/api';
import './ProductManagement.css';

export const ProductManagement = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', image: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      fetchProducts();
    }
  }, [user]);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll('', 1, 100);
      setProducts(response.data.products);
    } catch (err) {
      setError('Failed to fetch products');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (editingId) {
        await productAPI.update(editingId, formData);
        setSuccess('Product updated successfully');
        setEditingId(null);
      } else {
        await productAPI.create(formData);
        setSuccess('Product created successfully');
      }
      setFormData({ name: '', description: '', price: '', image: '' });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        setSuccess('Product deleted successfully');
        fetchProducts();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', price: '', image: '' });
  };

  if (!user) {
    return (
      <div className="product-management">
        <div className="error-message">Please login to manage products</div>
      </div>
    );
  }

  return (
    <div className="product-management">
      <h1>Product Management</h1>

      <div className="management-container">
        <div className="product-form-section">
          <h2>{editingId ? 'Edit Product' : 'Create New Product'}</h2>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form onSubmit={handleSubmit} className="product-form">
            <div className="form-group">
              <label htmlFor="name">Product Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter product name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Enter product description"
                rows="4"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Price *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>

            <div className="form-group">
              <label htmlFor="image">Image URL</label>
              <input
                type="url"
                id="image"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="form-buttons">
              <button type="submit" disabled={loading}>
                {loading ? 'Processing...' : editingId ? 'Update Product' : 'Create Product'}
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className="cancel-btn">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="products-list-section">
          <h2>Your Products</h2>
          {products.length === 0 ? (
            <p className="no-products">No products yet. Create one!</p>
          ) : (
            <div className="products-table">
              {products.map((product) => (
                <div key={product._id} className="product-row">
                  <div className="product-details">
                    <h4>{product.name}</h4>
                    <p>${product.price.toFixed(2)}</p>
                  </div>
                  <div className="product-actions">
                    <button className="edit-btn" onClick={() => handleEdit(product)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(product._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
