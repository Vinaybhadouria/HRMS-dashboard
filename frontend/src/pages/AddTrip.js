import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import './AddTrip.css';

const AddTrip = () => {
  
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    price: '',
    totalSeats: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  
    if (error) setError('');
    if (success) setSuccess('');
  };

  const validateForm = () => {
    const errors = [];

    if (!formData.from.trim()) errors.push('Source city is required');
    if (!formData.to.trim()) errors.push('Destination city is required');
    
    if (!formData.date) {
      errors.push('Date is required');
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        errors.push('Date cannot be in the past');
      }
    }

    if (!formData.time) errors.push('Time is required');
    
    if (!formData.price || formData.price <= 0) {
      errors.push('Price must be greater than 0');
    }
    
    if (!formData.totalSeats || formData.totalSeats <= 0) {
      errors.push('Total seats must be greater than 0');
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (errors.length > 0) {
      setError(errors[0]);
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const tripData = {
        ...formData,
        price: parseFloat(formData.price),
        totalSeats: parseInt(formData.totalSeats)
      };

      await axios.post("http://localhost:5000/api/trips", tripData);
      
      setSuccess('Trip added successfully!');
      setFormData({
        from: '',
        to: '',
        date: '',
        time: '',
        price: '',
        totalSeats: ''
      });
      
    
      setTimeout(() => {
        navigate('/admin/manage-trips');
      }, 2000);
      
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add trip. Please try again.';
      setError(message);
      console.error('Error adding trip:', error);
    } finally {
      setLoading(false);
    }
  };

  
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="add-trip-container">
      <div className="container">
        <div className="add-trip-header">
          <h1>Add New Trip</h1>
          <p>Create a new travel route for passengers</p>
        </div>

        <div className="add-trip-content">
          <div className="form-card card">
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {success && (
              <div className="success-message">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="from">From (Source)*</label>
                  <input
                    type="text"
                    id="from"
                    name="from"
                    value={formData.from}
                    onChange={handleChange}
                    required
                    placeholder="Enter source city"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="to">To (Destination)*</label>
                  <input
                    type="text"
                    id="to"
                    name="to"
                    value={formData.to}
                    onChange={handleChange}
                    required
                    placeholder="Enter destination city"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="date">Travel Date*</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={today}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">Departure Time*</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="price">Price per Seat ($)*</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    min="1"
                    step="0.01"
                    placeholder="Enter price"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="totalSeats">Total Seats*</label>
                  <input
                    type="number"
                    id="totalSeats"
                    name="totalSeats"
                    value={formData.totalSeats}
                    onChange={handleChange}
                    required
                    min="1"
                    placeholder="Enter total seats"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="btn-spinner"></div>
                      Adding Trip...
                    </>
                  ) : (
                    'Add Trip'
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={() => navigate('/admin/manage-trips')}
                  className="btn btn-secondary"
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          <div className="info-card card">
            <h3>💡 Trip Creation Tips</h3>
            <div className="tips-list">
              <div className="tip-item">
                <strong>Route Planning</strong>
                <p>Choose clear and recognizable city names for source and destination.</p>
              </div>
              
              <div className="tip-item">
                <strong>Pricing Strategy</strong>
                <p>Set competitive prices based on distance and demand.</p>
              </div>
              
              <div className="tip-item">
                <strong>Seat Capacity</strong>
                <p>Consider typical demand when setting total seats.</p>
              </div>
              
              <div className="tip-item">
                <strong>Schedule</strong>
                <p>Plan departure times that are convenient for passengers.</p>
              </div>
            </div>

            <div className="quick-stats">
              <h4>Quick Stats</h4>
              <div className="stats">
                <div className="stat">
                  <span className="stat-label">Admin</span>
                  <span className="stat-value">{user.name}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Role</span>
                  <span className="stat-value">{user.role}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTrip;