import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import Loader from '../components/Loader';
import './Profile.css';
import div from "../assets/div.png"
import {Link} from "react-router-dom"
const Profile = () => {
  const { user } = useAuth();
  const [userStats, setUserStats] = useState({
    totalBookings: 0,
    upcomingTrips: 0,
    totalSpent: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserStats();
  }, []);

  const fetchUserStats = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bookings/my-bookings");
      const bookings = res.data.data;
      
      const stats = {
        totalBookings: bookings.length,
        upcomingTrips: bookings.filter(booking => 
          new Date(booking.trip.date) >= new Date() && booking.status === 'confirmed'
        ).length,
        totalSpent: bookings
          .filter(booking => booking.status === 'confirmed')
          .reduce((total, booking) => total + booking.totalAmount, 0)
      };
      
      setUserStats(stats);
      setError('');
    } catch (error) {
      setError('Failed to load user statistics');
      console.error('Error fetching user stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="profile-container">
      <div className="container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your account information and view your travel statistics</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="profile-content">
      
          <div className="profile-card card">
            <div className="profile-avatar">
              <div className="avatar-icon">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
            
            <div className="profile-info">
              <h2>{user.name}</h2>
              <div className="profile-details">
                <div className="detail-item">
                  <span className="label">Email Address</span>
                  <span className="value">{user.email}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Account Type</span>
                  <span className={`value role ${user.role}`}>
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Member Since</span>
                  <span className="value">
                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Account ID</span>
                  <span className="value account-id">{user._id}</span>
                </div>
              </div>
            </div>
          </div>

      
          <div className="stats-card card">
            <h3>Travel Statistics</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <span className="stat-number">{userStats.totalBookings}</span>
                  <span className="stat-label">Total Bookings</span>
                </div>
              </div>
              
              <div className="stat-item">
                <div className="stat-icon"><img src={div} width={40}/></div>
                <div className="stat-content">
                  <span className="stat-number">{userStats.upcomingTrips}</span>
                  <span className="stat-label">Upcoming Trips</span>
                </div>
              </div>
              
              <div className="stat-item">
                <div className="stat-icon">💰</div>
                <div className="stat-content">
                  <span className="stat-number">${userStats.totalSpent}</span>
                  <span className="stat-label">Total Spent</span>
                </div>
              </div>
              
              <div className="stat-item">
                <div className="stat-icon">⭐</div>
                <div className="stat-content">
                  <span className="stat-number">
                    {userStats.totalBookings >= 10 ? 'Gold' : 
                     userStats.totalBookings >= 5 ? 'Silver' : 'Bronze'}
                  </span>
                  <span className="stat-label">Member Tier</span>
                </div>
              </div>
            </div>
          </div>

      
          <div className="actions-card card">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <div className="action-item">
                <div className="action-icon">🔍</div>
                <div className="action-content">
                  <h4>Find Trips</h4>
                  <p>Discover new destinations and book your next journey</p>
                </div>
                <Link to="/" className="btn btn-primary">Explore</Link>
              </div>
              
              <div className="action-item">
                <div className="action-icon">📋</div>
                <div className="action-content">
                  <h4>My Bookings</h4>
                  <p>View and manage your upcoming and past trips</p>
                </div>
                <Link to="/my-bookings" className="btn btn-secondary">View</Link>
              </div>
              
              {user.role === 'admin' && (
                <div className="action-item">
                  <div className="action-icon">⚙️</div>
                  <div className="action-content">
                    <h4>Admin Panel</h4>
                    <p>Manage trips and system settings</p>
                  </div>
                  <Link to="/admin" className="btn btn-primary">Manage</Link>
                </div>
              )}
            </div>
          </div>

          
          <div className="account-card card">
            <h3>Account Information</h3>
            <div className="account-details">
              <div className="info-section">
                <h4>Personal Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Full Name</span>
                    <span className="info-value">{user.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Email</span>
                    <span className="info-value">{user.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Phone</span>
                    <span className="info-value">Not provided</span>
                  </div>
                </div>
              </div>
              
              <div className="info-section">
                <h4>Account Details</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">User ID</span>
                    <span className="info-value id">{user._id}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Role</span>
                    <span className="info-value role">{user.role}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Status</span>
                    <span className="info-value status active">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;