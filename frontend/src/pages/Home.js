import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import './Home.css';

const Home = () => {
  const [trips, setTrips] = useState([]);
  const [filteredTrips, setFilteredTrips] = useState([]);
  const [filters, setFilters] = useState({
    from: '',
    to: '',
    date: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchTrips();
  }, []);

  useEffect(() => {
    filterTrips();
  }, [trips, filters]);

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

  const filterTrips = () => {
    let filtered = trips;

    if (filters.from) {
      filtered = filtered.filter(trip => 
        trip.from.toLowerCase().includes(filters.from.toLowerCase())
      );
    }

    if (filters.to) {
      filtered = filtered.filter(trip => 
        trip.to.toLowerCase().includes(filters.to.toLowerCase())
      );
    }

    if (filters.date) {
      filtered = filtered.filter(trip => 
        new Date(trip.date).toISOString().split('T')[0] === filters.date
      );
    }

    setFilteredTrips(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      from: '',
      to: '',
      date: ''
    });
  };

  if (loading) return <Loader />;

  return (
    <div className="home-container">
      <div className="container">
        <header className="home-header">
          <h1>Find Your Next Journey</h1>
          <p>Discover available trips and book your seats with ease</p>
        </header>

      
        <div className="search-section">
          <div className="search-filters card">
            <h3>Search Trips</h3>
            <div className="filters-grid">
              <div className="filter-group">
                <label htmlFor="from">From</label>
                <input
                  type="text"
                  id="from"
                  name="from"
                  value={filters.from}
                  onChange={handleFilterChange}
                  placeholder="Enter source city"
                />
              </div>
              
              <div className="filter-group">
                <label htmlFor="to">To</label>
                <input
                  type="text"
                  id="to"
                  name="to"
                  value={filters.to}
                  onChange={handleFilterChange}
                  placeholder="Enter destination city"
                />
              </div>
              
              <div className="filter-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={filters.date}
                  onChange={handleFilterChange}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div className="filter-group">
                <label>&nbsp;</label>
                <button onClick={clearFilters} className="btn btn-secondary">
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>

      
        <section className="trips-section">
          <div className="section-header">
            <h2>Available Trips</h2>
            <p>      Choose from our carefully selected destination and enjoy a comfortable journey {filteredTrips.length} </p>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {filteredTrips.length === 0 ? (
            <div className="no-trips">
              <div className="no-trips-icon">🚌</div>
              <h3>No trips available</h3>
              <p>
                {trips.length === 0 
                  ? 'No trips have been added yet. Admin can add trips from the Admin Panel.'
                  : 'No trips match your search criteria. Try adjusting your filters.'
                }
              </p>
              {isAuthenticated && (
                <Link to="/admin/add-trip" className="btn btn-primary">
                  Add New Trip
                </Link>
              )}
            </div>
          ) : (
            <div className="trips-grid">
              {filteredTrips.map(trip => (
                <div key={trip._id} className="trip-card card">
                  <div className="trip-header">
                    <h3>{trip.from} → {trip.to}</h3>
                    <div className="trip-price">${trip.price}</div>
                  </div>
                  
                  <div className="trip-details">
                    <div className="trip-info">
                      <span className="info-label">Date:</span>
                      <span>{new Date(trip.date).toLocaleDateString()}</span>
                    </div>
                    <div className="trip-info">
                      <span className="info-label">Time:</span>
                      <span>{trip.time}</span>
                    </div>
                    <div className="trip-info">
                      <span className="info-label">Available Seats:</span>
                      <span className={`seats ${trip.availableSeats < 10 ? 'low' : ''}`}>
                 {trip.availableSeats}
                      </span>
                    </div>
                  </div>

                  <div className="trip-actions">
                    {isAuthenticated ? (
                      <Link 
                        to={`/trip/${trip._id}`} 
                        className="btn btn-primary w-100"
                         style={{display:"flex",justifyContent:"center"}}
                      >
                        Book Now
                      </Link>
                    ) : (
                      <Link 
                        to="/login" 
                        className="btn btn-secondary w-100"
                         style={{display:"flex",justifyContent:"center"}}
                      >
                        Login to Book
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;


