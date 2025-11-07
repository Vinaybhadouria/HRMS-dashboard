import React, { useState } from 'react';
import './CheckoutPayment.css';

const CheckoutPayment = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('digital');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle payment processing
    console.log('Payment data:', formData);
  };

  const bookingDetails = {
    route: 'New York to Boston',
    date: '2024-05-15',
    time: '10:30 AM',
    transport: 'Flight',
    seats: ['E5', 'E6'],
    total: 96.00
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>Checkout & Payment</h1>
      </div>

      <div className="checkout-content">
        {/* Left Column - Forms */}
        <div className="checkout-forms">
          {/* Personal Information Section */}
          <section className="form-section">
            <h2>Your Information</h2>
            <p className="section-subtitle">
              Please provide your contact details for this booking.
            </p>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Your Name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email Address"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Your Phone Number"
                className="form-input"
              />
            </div>
          </section>

          <div className="divider"></div>

          {/* Payment Method Section */}
          <section className="form-section">
            <h2>Payment Method</h2>
            
            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                />
                <span className="radio-custom"></span>
                Credit or Debit Card
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="digital"
                  checked={paymentMethod === 'digital'}
                  onChange={() => setPaymentMethod('digital')}
                />
                <span className="radio-custom"></span>
                Digital Wallet (e.g., PayPal, Apple Pay)
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="card-details">
                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    className="form-input"
                    maxLength="19"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Cardholder Name</label>
                  <input
                    type="text"
                    name="cardholderName"
                    value={formData.cardholderName}
                    onChange={handleInputChange}
                    placeholder="Name"
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      className="form-input"
                      maxLength="5"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      className="form-input"
                      maxLength="3"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'digital' && (
              <div className="digital-wallet-info">
                <p>You will be redirected to your preferred digital wallet to complete the payment securely.</p>
              </div>
            )}
          </section>
        </div>

        {/* Right Column - Booking Summary */}
        <div className="booking-summary">
          <div className="summary-card">
            <h2>Booking Summary</h2>
            
            <div className="summary-item">
              <div className="summary-label">Route:</div>
              <div className="summary-value">{bookingDetails.route}</div>
            </div>

            <div className="summary-item">
              <div className="summary-label">Date:</div>
              <div className="summary-value">{bookingDetails.date}</div>
            </div>

            <div className="summary-item">
              <div className="summary-label">Time:</div>
              <div className="summary-value">{bookingDetails.time}</div>
            </div>

            <div className="summary-item">
              <div className="summary-label">Transport:</div>
              <div className="summary-value">{bookingDetails.transport}</div>
            </div>

            <div className="summary-item">
              <div className="summary-label">Seats:</div>
              <div className="summary-value">
                {bookingDetails.seats.join(', ')}
              </div>
            </div>

            <div className="summary-divider"></div>

            <div className="total-section">
              <div className="total-label">Total Fare:</div>
              <div className="total-amount">USD {bookingDetails.total.toFixed(2)}</div>
            </div>

            <button 
              type="submit" 
              className="payment-button"
              onClick={handleSubmit}
            >
              Complete Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPayment;