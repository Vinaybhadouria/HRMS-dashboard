import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import './AdminPanel.css';
import div from "../assets/div.png"
const AdminPanel = () => {
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalBookings: 0,
    availableSeats: 0,
    totalRevenue: 0
  });
  const [recentTrips, setRecentTrips] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      
      const tripsRes = await axios.get("http://localhost:5000/api/trips");
      const trips = tripsRes.data.data;
      
    
      const bookingsRes = await axios.get("http://localhost:5000/api/bookings/my-bookings");
      const bookings = bookingsRes.data.data;
      
      // Calculate stats
      const totalTrips = trips.length;
      const totalBookings = bookings.length;
      const availableSeats = trips.reduce((total, trip) => total + trip.availableSeats, 0);
      const totalRevenue = bookings
        .filter(booking => booking.status === 'confirmed')
        .reduce((total, booking) => total + booking.totalAmount, 0);
      
      setStats({
        totalTrips,
        totalBookings,
        availableSeats,
        totalRevenue
      });
      
      
      setRecentTrips(trips.slice(0, 5));
      
    
      setRecentBookings(bookings.slice(0, 5));
      
      setError('');
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="admin-container">
      <div className="container">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Manage your HRMS system and monitor activities</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        
        <div className="stats-section">
          <h2>Overview</h2>
          <div className="stats-grid">
            <div className="stat-card card">
              <div className="stat-icon"><img src={div} width={50}/></div>
              <div className="stat-content">
                <span className="stat-number">{stats.totalTrips}</span>
                <span className="stat-label">Total Trips</span>
              </div>
            </div>
            
            <div className="stat-card card">
              <div className="stat-icon">📋</div>
              <div className="stat-content">
                <span className="stat-number">{stats.totalBookings}</span>
                <span className="stat-label">Total Bookings</span>
              </div>
            </div>
            
            <div className="stat-card card">
              <div className="stat-icon">💺</div>
              <div className="stat-content">
                <span className="stat-number">{stats.availableSeats}</span>
                <span className="stat-label">Available Seats</span>
              </div>
            </div>
            
            <div className="stat-card card">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <span className="stat-number">${stats.totalRevenue}</span>
                <span className="stat-label">Total Revenue</span>
              </div>
            </div>
          </div>
        </div>

        
        <div className="actions-section">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/admin/add-trip" className="action-card card">
              <div className="action-icon">➕</div>
              <div className="action-content">
                <h3>Add New Trip</h3>
                <p>Create a new travel route and schedule</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>
            
            <Link to="/admin/manage-trips" className="action-card card">
              <div className="action-icon">✏️</div>
              <div className="action-content">
                <h3>Manage Trips</h3>
                <p>Edit or delete existing trips</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>
            
            <div className="action-card card coming-soon">
              <div className="action-icon">👥</div>
              <div className="action-content">
                <h3>User Management</h3>
                <p>Manage user accounts and permissions</p>
              </div>
              <span className="coming-soon-badge">Soon</span>
            </div>
            
            <div className="action-card card coming-soon">
              <div className="action-icon">📊</div>
              <div className="action-content">
                <h3>Analytics</h3>
                <p>View detailed reports and insights</p>
              </div>
              <span className="coming-soon-badge">Soon</span>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="activities-section">
          <div className="recent-trips">
            <h3>Recent Trips</h3>
            <div className="trips-list">
              {recentTrips.length === 0 ? (
                <div className="no-data">
                  <p>No trips available</p>
                  <Link to="/admin/add-trip" className="btn btn-primary">
                    Add First Trip
                  </Link>
                </div>
              ) : (
                recentTrips.map(trip => (
                  <div key={trip._id} className="trip-item">
                    <div className="trip-route">
                      <span className="from">{trip.from}</span>
                      <span className="arrow">→</span>
                      <span className="to">{trip.to}</span>
                    </div>
                    <div className="trip-details">
                      <span>{new Date(trip.date).toLocaleDateString()}</span>
                      <span>{trip.time}</span>
                      <span>{trip.availableSeats} seats left</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="recent-bookings">
            <h3>Recent Bookings</h3>
            <div className="bookings-list">
              {recentBookings.length === 0 ? (
                <div className="no-data">
                  <p>No bookings yet</p>
                </div>
              ) : (
                recentBookings.map(booking => (
                  <div key={booking._id} className="booking-item">
                    <div className="booking-header">
                      <span className="booking-id">#{booking._id.slice(-6)}</span>
                      <span className={`status ${booking.status}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="booking-details">
                      <span>{booking.trip.from} → {booking.trip.to}</span>
                      <span>${booking.totalAmount}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;