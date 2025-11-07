
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { motion, AnimatePresence } from 'framer-motion';
import './Checkout.css';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { trip, selectedSeats, totalAmount } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState('');

  
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  useEffect(() => {
    if (!trip || !selectedSeats) {
      navigate('/', { replace: true });
    }
  }, [trip, selectedSeats, navigate]);

  const handleCardDetailChange = (e) => {
    const { name, value } = e.target;
    let formatted = value;

    if (name === 'cardNumber') {
      formatted = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19);
    } else if (name === 'expiryDate') {
      formatted = value.replace(/\D/g, '');
      if (formatted.length >= 2) formatted = formatted.slice(0, 2) + '/' + formatted.slice(2, 4);
      formatted = formatted.slice(0, 5);
    } else if (name === 'cvv') {
      formatted = value.replace(/\D/g, '').slice(0, 4);
    } else {
      formatted = value;
    }

    setCardDetails(prev => ({ ...prev, [name]: formatted }));
  };

  const handlePayment = async () => {
    if (paymentMethod === 'card') {
      const rawCard = cardDetails.cardNumber.replace(/\s/g, '');
      if (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardholderName) {
        setError('Please fill all card details');
        return;
      }
      if (rawCard.length !== 16) {
        setError('Invalid card number');
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(cardDetails.expiryDate)) {
        setError('Invalid expiry (MM/YY)');
        return;
      }
      if (cardDetails.cvv.length < 3) {
        setError('Invalid CVV');
        return;
      }
    }

    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/bookings', {
        trip: trip._id,
        seats: selectedSeats,
        totalAmount,
        paymentMethod
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      navigate('/booking-confirmation', {
        state: { booking: res.data, trip, selectedSeats },
        replace: true
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  // Interactive Seat Grid
  const renderSeatGrid = () => {
    const totalSeats = trip.totalSeats || 40;
    const rows = Math.ceil(totalSeats / 4);
    const seats = [];

    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 1; j <= 4; j++) {
        const seatNum = i * 4 + j;
        if (seatNum > totalSeats) break;
        const isSelected = selectedSeats.includes(seatNum);
        row.push(
          <motion.div
            key={seatNum}
            className={`seat ${isSelected ? 'selected' : 'available'}`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            {seatNum}
          </motion.div>
        );
      }
      seats.push(
        <div key={i} className="seat-row">
          {row}
          {row.length < 4 && <div className="seat-aisle" />}
        </div>
      );
    }
    return seats;
  };

  return (
    <motion.div
      className="checkout-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="checkout-container">
        {/* Progress Steps */}
        <div className="progress-steps">
          <div className="step completed">Select Trip</div>
          <div className="step completed">Choose Seats</div>
          <div className="step active">Payment</div>
          <div className="step">Confirmation</div>
        </div>

        <motion.h1 variants={itemVariants}>Complete Your Booking</motion.h1>
        <motion.p variants={itemVariants} className="subtitle">
          Secure payment • Instant confirmation
        </motion.p>

        <div className="checkout-grid">
          {/* Booking Summary */}
          <motion.div variants={itemVariants} className="summary-card hover-card">
            <h2>Booking Summary</h2>

            <div className="trip-route">
              <div className="route-point">
                <span className="city">{trip.from}</span>
                <span className="time">{trip.time}</span>
              </div>
              <div className="route-line">
                <div className="line"></div>
                <div className="bus-icon">Bus</div>
              </div>
              <div className="route-point">
                <span className="city">{trip.to}</span>
                <span className="date">{new Date(trip.date).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
              </div>
            </div>

            <div className="seat-visualizer">
              <h4>Selected Seats</h4>
              <div className="bus-layout">
                <div className="driver">Driver</div>
                {renderSeatGrid()}
              </div>
              <div className="legend">
                <span><div className="legend-box selected"></div> Your Seat</span>
                <span><div className="legend-box available"></div> Available</span>
              </div>
            </div>

            <div className="price-breakdown">
              <div className="price-line">
                <span>{selectedSeats.length} × ${trip.price} per seat</span>
                <span>${totalAmount}</span>
              </div>
              <div className="price-line total">
                <strong>Total Amount</strong>
                <strong>${totalAmount}</strong>
              </div>
            </div>
          </motion.div>

          {/* Payment Section */}
          <motion.div variants={itemVariants} className="payment-card hover-card">
            <h2>Payment Method</h2>

            <AnimatePresence mode="wait">
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="error-box"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="payment-methods">
              {[
                { icon: 'Credit Card', label: 'Credit/Debit Card', value: 'card' },
                { icon: 'PayPal', label: 'PayPal', value: 'paypal' },
                { icon: 'Wallet', label: 'Digital Wallet', value: 'wallet' },
              ].map((method) => (
                <motion.label
                  key={method.value}
                  className={`payment-option ${paymentMethod === method.value ? 'active' : ''}`}
                  whileHover={{ scale: 0.9 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setPaymentMethod(method.value)}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={() => {}}
                  />
                  <span className="method-icon" style={{fontSize:"15px" ,fontWeight:"bold"}}>{method.icon}</span>
                  
                </motion.label>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {paymentMethod === 'card' && (
                <motion.div
                  key="card-form"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="card-info"
                >
                  <div className="input-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardDetails.cardNumber}
                      onChange={handleCardDetailChange}
                      onFocus={() => setFocusedField('cardNumber')}
                      onBlur={() => setFocusedField('')}
                      maxLength="19"
                    />
                  </div>

                  <div className="input-row">
                    <div className="input-group">
                      <label>Expiry</label>
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={cardDetails.expiryDate}
                        onChange={handleCardDetailChange}
                        onFocus={() => setFocusedField('expiryDate')}
                        onBlur={() => setFocusedField('')}
                        maxLength="5"
                      />
                    </div>
                    <div className="input-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        placeholder="123"
                        value={cardDetails.cvv}
                        onChange={handleCardDetailChange}
                        onFocus={() => setFocusedField('cvv')}
                        onBlur={() => setFocusedField('')}
                        maxLength="4"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Cardholder Name</label>
                    <input
                      type="text"
                      name="cardholderName"
                      placeholder="John Doe"
                      value={cardDetails.cardholderName}
                      onChange={handleCardDetailChange}
                    />
                  </div>
                </motion.div>
              )}

              {paymentMethod !== 'card' && (
                <motion.div
                  key="alt-payment"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="alt-payment-info"
                >
                  <p>
                    {paymentMethod === 'paypal'
                      ? 'Redirecting to PayPal...'
                      : 'Connect your wallet to complete payment.'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={handlePayment}
              disabled={loading}
              className="pay-button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <span className="loading">Processing...</span>
              ) : (
                <>
                  <span>Pay ${totalAmount}</span>
                  <span>Secure</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>
       </motion.div>
  );
};

export default Checkout;