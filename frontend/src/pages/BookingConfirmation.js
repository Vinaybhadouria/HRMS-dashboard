
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './BookingConfirmation.css';

const BookingConfirmation = () => {
  const location = useLocation();
  const { user } = useAuth();

  const { booking: bookingResponse } = location.state || {};
  const booking = bookingResponse?.data?.booking || bookingResponse?.booking || bookingResponse;

  if (!booking) {
    return (
      <div className="confirmation-container">
        <div className="container">
          <div className="error-state">
            <h2>Booking Not Found</h2>
            <p>No booking information available. Please start a new booking.</p>
            <Link to="/" className="btn btn-primary">
              Book a Trip
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const trip = booking.trip || {};
  const from = trip.from || 'Unknown';
  const to = trip.to || 'Unknown';
  const date = trip.date || booking.bookingDate;
  const time = trip.time || 'Unknown';
  const price = trip.price || booking.totalAmount / (booking.seats?.length || 1);

  
  const downloadTicket = () => {
    const content = `
╔═══════════════════════════════════════╗
║           TRAVELPRO                   ║
║           BOOKING TICKET              ║
╠═══════════════════════════════════════╣
║                                       ║
║  Booking ID: ${booking._id}           ║
║  Passenger : ${user?.name || 'N/A'}    ║
║  Email     : ${user?.email || 'N/A'}   ║
║                                       ║
║  Route : ${from} → ${to}            ║
║  Date  : ${new Date(date).toLocaleDateString()}   ║
║  Time  : ${time}                       ║
║  Seats : ${booking.seats?.join(', ') || 'N/A'}   ║
║  Total : $${booking.totalAmount}       ║
║  Status: ${(booking.status || 'confirmed').toUpperCase()} ║
║  Booked: ${new Date(booking.bookingDate).toLocaleString()} ║
║                                       ║
║  Thank you for choosing TravelPro!    ║
║  Have a safe journey!                 ║
║                                       ║
╚═══════════════════════════════════════╝
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `travelpro-ticket-${booking._id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  
  const printTicket = () => {
    const html = `
      <div style="font-family:Arial,sans-serif;padding:30px;max-width:420px;margin:auto;">
        <h2 style="text-align:center;color:#2c3e50;">TravelPro – Booking Ticket</h2>
        <div style="border:2px solid #3498db;padding:20px;border-radius:12px;background:#f9f9f9;">
          <p style="margin:8px 0;"><strong>Booking ID:</strong> ${booking._id}</p>
          <p style="margin:8px 0;"><strong>Passenger:</strong> ${user?.name || 'N/A'}</p>
          <p style="margin:8px 0;"><strong>Route:</strong> ${from} → ${to}</p>
          <p style="margin:8px 0;"><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
          <p style="margin:8px 0;"><strong>Time:</strong> ${time}</p>
          <p style="margin:8px 0;"><strong>Seats:</strong> ${booking.seats?.join(', ') || 'N/A'}</p>
          <p style="margin:8px 0;"><strong>Total:</strong> $${booking.totalAmount}</p>
          <p style="margin:8px 0;"><strong>Status:</strong> ${(booking.status || 'confirmed').toUpperCase()}</p>
        </div>
        <p style="text-align:center;margin-top:25px;color:#555;font-style:italic;">
          Thank you for choosing TravelPro! Have a safe journey.
        </p>
      </div>
    `;

    const win = window.open('', '_blank');
    win.document.write(`
      <html><head><title>Ticket – ${booking._id}</title></head><body>${html}</body></html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 500);
  };

  return (
    <div className="confirmation-container">
      <div className="container">
        <div className="confirmation-card">

      
          <div className="confirmation-header">
            
            <h1>Booking Confirmed!</h1>
            <p className="confirmation-subtitle">
              Your trip has been successfully booked. Booking ID: <strong>{booking._id}</strong>
            </p>
          </div>

          
          <div className="booking-details-section">
            <h2>Booking Details</h2>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Booking ID</span>
                <span className="detail-value">{booking._id}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Passenger</span>
                <span className="detail-value">{user?.name || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">{user?.email || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Route</span>
                <span className="detail-value route">{from} → {to}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Travel Date</span>
                <span className="detail-value">
                  {new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Departure Time</span>
                <span className="detail-value">{time}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Seat Numbers</span>
                <span className="detail-value seats">{booking.seats?.join(', ') || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Total Amount</span>
                <span className="detail-value amount">${booking.totalAmount}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status</span>
                <span className={`detail-value status ${booking.status || 'confirmed'}`}>
                  {(booking.status || 'confirmed').charAt(0).toUpperCase() +
                    (booking.status || 'confirmed').slice(1)}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Booked On</span>
                <span className="detail-value">{new Date(booking.bookingDate).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Ticket Actions */}
          <div className="ticket-actions">
            <h3>Your Ticket</h3>
            <div className="action-buttons">
              <button onClick={downloadTicket} className="btn btn-primary">
                Download Ticket
              </button>
              <button onClick={printTicket} className="btn btn-secondary">
                Print Ticket
              </button>
            </div>
          </div>

        
         
          
          <div className="confirmation-actions">
            <Link to="/my-bookings" className="btn btn-primary">
              View My Bookings
            </Link>
            <Link to="/" className="btn btn-secondary">
              Book Another Trip
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;