import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';
import './ManageTrips.css';
import div from "../assets/div.png"
const ManageTrips = () => {
  const [trips, setTrips] = useState([]);
  const [editingTrip, setEditingTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/trips');
      setTrips(res.data.data);
      setError('');
    } catch (error) {
      setError('Failed to load trips. Please try again.');
      console.error('Error fetching trips:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (trip) => {
    setEditingTrip({
      ...trip,
      date: new Date(trip.date).toISOString().split('T')[0]
    });
    setError('');
    setSuccess('');
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingTrip(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const updateTrip = async (e) => {
    e.preventDefault();
    
    if (!editingTrip.from.trim() || !editingTrip.to.trim()) {
      setError('Source and destination are required');
      return;
    }

    try {
      setLoading(true);
      const updateData = {
        ...editingTrip,
        price: parseFloat(editingTrip.price),
        totalSeats: parseInt(editingTrip.totalSeats)
      };

      await axios.put(`http://localhost:5000/api/trips/${editingTrip._id}`, updateData);
      
      setSuccess('Trip updated successfully!');
      setEditingTrip(null);
      fetchTrips();
      
      
      setTimeout(() => {
        setSuccess('');
      }, 3000);
      
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update trip. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditingTrip(null);
    setError('');
    setSuccess('');
  };

  const confirmDelete = (tripId) => {
    setDeleteConfirm(tripId);
  };

  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  const deleteTrip = async (tripId) => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5000/api/trips/${tripId}`);
      
      setSuccess('Trip deleted successfully!');
      setDeleteConfirm(null);
      fetchTrips();
      
      
      setTimeout(() => {
        setSuccess('');
      }, 3000);
      
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete trip. Please try again.';
      setError(message);
      setDeleteConfirm(null);
    } finally {
      setLoading(false);
    }
  };

  const getAvailableSeatsPercentage = (trip) => {
    return Math.round((trip.availableSeats / trip.totalSeats) * 100);
  };

  const getSeatStatus = (percentage) => {
    if (percentage >= 50) return 'good';
    if (percentage >= 20) return 'warning';
    return 'critical';
  };

  if (loading && trips.length === 0) return <Loader />;

  return (
    <div className="manage-trips-container">
      <div className="container">
        <div className="manage-trips-header">
          <div className="header-content">
            <h1>Manage Trips</h1>
            <p>View, edit, or delete existing travel routes</p>
          </div>
          <Link to="/admin/add-trip" className="btn btn-primary">
            ➕ Add New Trip
          </Link>
        </div>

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

        {editingTrip ? (
          <div className="edit-form-card card">
            <h2>Edit Trip</h2>
            <form onSubmit={updateTrip}>
              <div className="form-grid">
                <div className="form-group">
                  <label>From (Source)</label>
                  <input
                    type="text"
                    name="from"
                    value={editingTrip.from}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>To (Destination)</label>
                  <input
                    type="text"
                    name="to"
                    value={editingTrip.to}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={editingTrip.date}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    name="time"
                    value={editingTrip.time}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={editingTrip.price}
                    onChange={handleEditChange}
                    required
                    min="1"
                    step="0.01"
                  />
                </div>

                <div className="form-group">
                  <label>Total Seats</label>
                  <input
                    type="number"
                    name="totalSeats"
                    value={editingTrip.totalSeats}
                    onChange={handleEditChange}
                    required
                    min="1"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Updating...' : 'Update Trip'}
                </button>
                <button type="button" onClick={cancelEdit} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="trips-list">
            {trips.length === 0 ? (
              <div className="no-trips">
                <div className="no-trips-icon"><img src={div} width={50}/></div>
                <h3>No Trips Available</h3>
                <p>You haven't created any trips yet. Start by adding your first trip!</p>
                <Link to="/admin/add-trip" className="btn btn-primary">
                  Add Your First Trip
                </Link>
              </div>
            ) : (
              trips.map(trip => (
                <div key={trip._id} className="trip-card card">
                  <div className="trip-header">
                    <div className="trip-route">
                      <h3>{trip.from} → {trip.to}</h3>
                      <div className="trip-meta">
                        <span className="date">
                          {new Date(trip.date).toLocaleDateString()}
                        </span>
                        <span className="time">{trip.time}</span>
                      </div>
                    </div>
                    <div className="trip-price">
                      ${trip.price}
                    </div>
                  </div>

                  <div className="trip-details">
                    <div className="seats-info">
                      <div className="seats-stats">
                        <span className="available">{trip.availableSeats}</span>
                        <span className="separator">/</span>
                        <span className="total">{trip.totalSeats}</span>
                        <span className="label">seats available</span>
                      </div>
                      <div className={`seats-progress ${getSeatStatus(getAvailableSeatsPercentage(trip))}`}>
                        <div 
                          className="progress-bar"
                          style={{ width: `${getAvailableSeatsPercentage(trip)}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="trip-actions">
                      <button 
                        onClick={() => handleEdit(trip)}
                        className="btn btn-secondary"
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        onClick={() => confirmDelete(trip._id)}
                        className="btn btn-danger"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>

                  {/* Delete Confirmation Modal */}
                  {deleteConfirm === trip._id && (
                    <div className="delete-confirm-overlay">
                      <div className="delete-confirm-modal">
                        <h4>Confirm Deletion</h4>
                        <p>Are you sure you want to delete this trip? This action cannot be undone.</p>
                        <div className="confirm-actions">
                          <button 
                            onClick={() => deleteTrip(trip._id)}
                            className="btn btn-danger"
                            disabled={loading}
                          >
                            {loading ? 'Deleting...' : 'Yes, Delete'}
                          </button>
                          <button 
                            onClick={cancelDelete}
                            className="btn btn-secondary"
                            disabled={loading}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {trips.length > 0 && !editingTrip && (
          <div className="trips-summary">
            <div className="summary-card card">
              <h3>Trips Summary</h3>
              <div className="summary-stats">
                <div className="summary-item">
                  <span className="label">Total Trips</span>
                  <span className="value">{trips.length}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Total Seats</span>
                  <span className="value">
                    {trips.reduce((total, trip) => total + trip.totalSeats, 0)}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="label">Available Seats</span>
                  <span className="value">
                    {trips.reduce((total, trip) => total + trip.availableSeats, 0)}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="label">Occupancy Rate</span>
                  <span className="value">
                    {Math.round(
                      (1 - (trips.reduce((total, trip) => total + trip.availableSeats, 0) / 
                      trips.reduce((total, trip) => total + trip.totalSeats, 0))) * 100
                    )}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageTrips;