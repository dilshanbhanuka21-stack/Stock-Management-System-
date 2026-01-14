import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import './Movements.css';

const Movements = () => {
  const [movements, setMovements] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const { isAdmin } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formData, setFormData] = useState({
    product_id: '',
    type: 'IN',
    qty: '',
    note: '',
    movement_date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchProducts();
    fetchMovements();
  }, [currentPage]);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/api/products', { params: { limit: 1000 } });
      setProducts(response.data.products);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  const fetchMovements = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/movements', {
        params: { page: currentPage, limit: 20 }
      });
      setMovements(response.data.movements);
      setTotalPages(response.data.totalPages);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch stock movements');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!formData.product_id || !formData.qty) {
      setError('Please fill in all required fields');
      return;
    }

    if (parseInt(formData.qty) < 1) {
      setError('Quantity must be at least 1');
      return;
    }

    try {
      await api.post('/api/movements', {
        ...formData,
        qty: parseInt(formData.qty),
        product_id: parseInt(formData.product_id)
      });
      setShowModal(false);
      setFormData({
        product_id: '',
        type: 'IN',
        qty: '',
        note: '',
        movement_date: new Date().toISOString().split('T')[0]
      });
      fetchMovements();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create stock movement');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this movement?')) {
      return;
    }

    try {
      await api.delete(`/api/movements/${id}`);
      fetchMovements();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete movement');
    }
  };

  const openModal = () => {
    setFormData({
      product_id: '',
      type: 'IN',
      qty: '',
      note: '',
      movement_date: new Date().toISOString().split('T')[0]
    });
    setError('');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setError('');
  };

  if (loading && movements.length === 0) {
    return <div className="loading">Loading movements...</div>;
  }

  return (
    <div className="movements-page">
      <div className="page-header">
        <h1>Stock Movements</h1>
        <button onClick={openModal} className="btn-primary">
          + New Movement
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="movements-table-container">
        <table className="movements-table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Product</th>
              <th>SKU</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>User</th>
              <th>Note</th>
              {isAdmin() && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {movements.length === 0 ? (
              <tr>
                <td colSpan={isAdmin() ? 8 : 7} className="no-data">
                  No stock movements found
                </td>
              </tr>
            ) : (
              movements.map((movement) => (
                <tr key={movement.id}>
                  <td>
                    {new Date(movement.movement_date).toLocaleString()}
                  </td>
                  <td>{movement.product?.name || 'N/A'}</td>
                  <td>{movement.product?.sku || 'N/A'}</td>
                  <td>
                    <span
                      className={`type-badge ${
                        movement.type === 'IN' ? 'type-in' : 'type-out'
                      }`}
                    >
                      {movement.type}
                    </span>
                  </td>
                  <td>{movement.qty}</td>
                  <td>{movement.user?.name || 'N/A'}</td>
                  <td>{movement.note || '-'}</td>
                  {isAdmin() && (
                    <td>
                      <button
                        onClick={() => handleDelete(movement.id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create Stock Movement</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product *</label>
                <select
                  name="product_id"
                  value={formData.product_id}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.sku} - {product.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="IN">IN</option>
                  <option value="OUT">OUT</option>
                </select>
              </div>
              <div className="form-group">
                <label>Quantity *</label>
                <input
                  type="number"
                  name="qty"
                  value={formData.qty}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>
              <div className="form-group">
                <label>Movement Date</label>
                <input
                  type="date"
                  name="movement_date"
                  value={formData.movement_date}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Note</label>
                <textarea
                  name="note"
                  value={formData.note}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Optional note about this movement"
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={closeModal} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Movement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Movements;
