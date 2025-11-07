import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';
import './TripDetails.css';
import div from "../assets/div.png"
import Alert from '@mui/material/Alert';

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTripDetails();
  }, [id]);

  const fetchTripDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/trips/${id}`);
      setTrip(res.data.data);
      setError('');
    } catch (error) {
      setError('Failed to load trip details. Please try again.');
      console.error('Error fetching trip details:', error);

<Alert severity="error">Error fetching trip details:{error}</Alert>
    } finally {
      setLoading(false);
    }
  };

  const handleSeatSelection = (seatNumber) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatNumber));
    } else {
      if (selectedSeats.length >= 4) {
        alert('You can select maximum 4 seats per booking');
        return;
      }
      if (seatNumber > trip.availableSeats) {
        alert('This seat is not available');
        return;
      }
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const proceedToCheckout = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    navigate('/checkout', { 
      state: { 
        trip, 
        selectedSeats,
        totalAmount: selectedSeats.length * trip.price
      } 
    });
  };

  const renderSeats = () => {
    if (!trip) return null;

    const seats = [];
    for (let i = 1; i <= trip.totalSeats; i++) {
      const isAvailable = i <= trip.availableSeats;
      const isSelected = selectedSeats.includes(i);
      
      let seatClass = 'seat';
      if (isSelected) {
        seatClass += ' selected';
      } else if (!isAvailable) {
        seatClass += ' occupied';
      } else {
        seatClass += ' available';
      }

      seats.push(
        <button
          key={i}
          className={seatClass}
          onClick={() => isAvailable && handleSeatSelection(i)}
          disabled={!isAvailable}
          type="button"
        >
          {i}
        </button>
      );
    }
    return seats;
  };

  if (loading) return <Loader />;
  if (error) return <div className="error">{error}</div>;
  if (!trip) return <div className="error">Trip not found</div>;

  return (
    <div className="trip-details-container">
      <div className="container">
        <div className="trip-details-header">
          <Link to="/" className="back-btn">
            ← Back to Trips
          </Link>
          <h1>Trip Details</h1>
        </div>

        <div className="trip-details-content">
        
          <div className="trip-info-card card">
            <div className="trip-route">
              <div className="route-from">
                <span className="city">{trip.from}</span>
                <span className="label">From</span>
              </div>
              <div className="route-arrow">→</div>
              <div className="route-to">
                <span className="city">{trip.to}</span>
                <span className="label">To</span>
              </div>
            </div>

            <div className="trip-details-grid">
              <div className="detail-item">
                <span className="label">Date</span>
                <span className="value">{new Date(trip.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="detail-item">
                <span className="label">Time</span>
                <span className="value">{trip.time}</span>
              </div>
              <div className="detail-item">
                <span className="label">Price per seat</span>
                <span className="value price">${trip.price}</span>
              </div>
              <div className="detail-item">
                <span className="label">Available Seats</span>
                <span className={`value seats ${trip.availableSeats < 5 ? 'low' : ''}`}>
                  {trip.availableSeats}
                </span>
              </div>
            </div>
          </div>

        
          <div className="seat-selection-card card">
            <div className="seat-selection-header">
              <h2>Select Your Seats</h2>
              <div className="selection-info">
                <span className="selected-count">
                  {selectedSeats.length} seat(s) selected
                </span>
                {selectedSeats.length > 0 && (
                  <span className="total-price">
                    Total: ${selectedSeats.length * trip.price}
                  </span>
                )}
              </div>
            </div>

            <div className="seats-container">
              <div className="bus-layout">
                <div className="bus-driver"><img src={div} width={52}/></div>
                <div className="seats-grid">
                  {renderSeats()}
                </div>
              </div>
            </div>

            <div className="seat-legend">
              <div className="legend-item">
                <div className="seat available"></div>
                <span>Available</span>
              </div>
              <div className="legend-item">
                <div className="seat selected"></div>
                <span>Selected</span>
              </div>
              <div className="legend-item">
                <div className="seat occupied"></div>
                <span>Occupied</span>
              </div>
            </div>

            {selectedSeats.length > 0 && (
              <div className="selection-summary">
                <h4>Selected Seats: {selectedSeats.join(', ')}</h4>
                <p>Total Amount: ${selectedSeats.length * trip.price}</p>
              </div>
            )}

            <div className="action-buttons">
              <button 
                className="btn btn-primary proceed-btn"
                onClick={proceedToCheckout}
                disabled={selectedSeats.length === 0}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetails;