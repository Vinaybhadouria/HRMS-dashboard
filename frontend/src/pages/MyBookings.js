
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import './MyBookings.css';

const MyBookings = () => {
  // ---------- State ----------
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  
  const [editModal, setEditModal] = useState(null);   
  const [editForm, setEditForm] = useState({ seats: [] });

  // ---------- Fetch ----------
  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/bookings/my-bookings');
      setBookings(res.data.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load bookings. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  
  const upcomingBookings = bookings.filter(b => {
    const d = new Date(b.trip.date);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return d >= today && b.status === 'confirmed';
  });

  const pastBookings = bookings.filter(b => {
    const d = new Date(b.trip.date);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return d < today || b.status === 'cancelled';
  });

  // ---------- CRUD ----------
  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/cancel`);
      alert('Cancelled');
      fetchBookings();
    } catch (e) {
      alert(e.response?.data?.message || 'Cancel failed');
    }
  };

  // Edit
  const openEdit = (booking) => {
    setEditForm({
      seats: booking.seats.join(', '), 
    });
    setEditModal(booking);
  };
  const closeEdit = () => {
    setEditModal(null);
    setEditForm({ seats: [] });
  };
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(p => ({ ...p, [name]: value }));
  };
  const submitEdit = async () => {
    if (!editModal) return;
    const payload = {
      seats: editForm.seats.split(',').map(s => s.trim()).filter(Boolean),
    };
    try {
      await axios.put(`http://localhost:5000/api/bookings/${editModal._id}`, payload);
      alert('Booking updated');

    

      closeEdit();
      fetchBookings();
    } catch (e) {
      alert(e.response?.data?.message || 'Update failed');
    }
  };


  const deleteBooking = async (id) => {
    if (!window.confirm('Permanently delete this booking?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/bookings/${id}/delete`);
      alert('Deleted');
      fetchBookings();
    } catch (e) {
      alert(e.response?.data?.message || 'Delete failed');
    }
  };

  // ---------- Ticket ----------
  const downloadTicket = (booking) => {
    const txt = `
HRMS DASHBOARD - BOOKING TICKET
================================
Booking ID: ${booking._id}
Passenger: ${user.name}
Email: ${user.email}
Trip Details:
-------------
Route: ${booking.trip.from} → ${booking.trip.to}
Date: ${new Date(booking.trip.date).toLocaleDateString()}
Time: ${booking.trip.time}
Seats: ${booking.seats.join(', ')}
Total Amount: $${booking.totalAmount}
Status: ${booking.status.toUpperCase()}
Booking Date: ${new Date(booking.bookingDate).toLocaleString()}
Important Notes:
---------------
• Arrive 30 min early
• Carry valid ID
• Show this ticket
• Seats non-transferable
Support: support@hrms.com
Thank you for choosing HRMS!
    `.trim();

    const blob = new Blob([txt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${booking._id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ---------- UI ----------
  const getStatusBadge = (status, tripDate) => {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const isPast = new Date(tripDate) < today;
    if (status === 'cancelled') return <span className="status-badge cancelled">Cancelled</span>;
    if (isPast) return <span className="status-badge completed">Completed</span>;
    return <span className="status-badge confirmed">Confirmed</span>;
  };

  if (loading) return <Loader />;

  return (
    <div className="my-bookings-container">
      <div className="container">
        <div className="bookings-header">
          <h1>My Bookings</h1>
          <p>View, edit, cancel or delete your tickets</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {/* Tabs */}
        <div className="bookings-tabs">
          <button
            className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming ({upcomingBookings.length})
          </button>
          <button
            className={`tab ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            Past / Cancelled ({pastBookings.length})
          </button>
        </div>

        {/* ---------- LIST ---------- */}
        <div className="bookings-content">
          {activeTab === 'upcoming' ? (
            <div className="bookings-list">
              {upcomingBookings.length === 0 ? (
                <div className="no-bookings">
                  <div className="no-bookings-icon">Calendar</div>
                  <h3>No Upcoming Trips</h3>
                  <p>Book your first trip now!</p>
                  <Link to="/" className="btn btn-primary">Book Now</Link>
                </div>
              ) : (
                upcomingBookings.map(b => (
                  <BookingCard
                    key={b._id}
                    booking={b}
                    isUpcoming
                    onEdit={() => openEdit(b)}
                    onCancel={() => cancelBooking(b._id)}
                    onDelete={() => deleteBooking(b._id)}
                    onDownload={() => downloadTicket(b)}
                    getStatusBadge={getStatusBadge}
                  />
                ))
              )}
            </div>
          ) : (
            <div className="bookings-list">
              {pastBookings.length === 0 ? (
                <div className="no-bookings">
                  <div className="no-bookings-icon">Hourglass</div>
                  <h3>No Past / Cancelled Trips</h3>
                </div>
              ) : (
                pastBookings.map(b => (
                  <BookingCard
                    key={b._id}
                    booking={b}
                    isUpcoming={false}
                    onEdit={null} 
                    onCancel={null}
                    onDelete={() => deleteBooking(b._id)}
                    onDownload={() => downloadTicket(b)}
                    getStatusBadge={getStatusBadge}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* ---------- EDIT MODAL ---------- */}
      {editModal && (
        <div className="modal-overlay" onClick={closeEdit}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Edit Booking #{editModal._id}</h2>
            <form onSubmit={e => { e.preventDefault(); submitEdit(); }}>
              <div className="form-group">
                <label>Seats (comma separated)</label>
                <input
                  name="seats"
                  value={editForm.seats}
                  onChange={handleEditChange}
                  placeholder="e.g. 12, 13"
                  required
                />
              </div>
              
              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">Save</button>
                <button type="button" onClick={closeEdit} className="btn btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- Re-usable Card ---------- */
const BookingCard = ({
  booking,
  isUpcoming,
  onEdit,
  onCancel,
  onDelete,
  onDownload,
  getStatusBadge,
}) => (
  <div className={`booking-card ${!isUpcoming ? 'past' : ''}`}>
    <div className="booking-header">
      <div className="route">
        <h3>{booking.trip.from} → {booking.trip.to}</h3>
        {getStatusBadge(booking.status, booking.trip.date)}
      </div>
      <div className="booking-id">ID: {booking._id}</div>
    </div>

    <div className="booking-details">
      <div className="detail-group">
        <div className="detail"><span className="label">Date:</span>
          {new Date(booking.trip.date).toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
          })}
        </div>
        <div className="detail"><span className="label">Time:</span> {booking.trip.time}</div>
        <div className="detail"><span className="label">Seats:</span> {booking.seats.join(', ')}</div>
      </div>
      <div className="detail-group">
        <div className="detail"><span className="label">Amount:</span> ${booking.totalAmount}</div>
        <div className="detail"><span className="label">Booked:</span> {new Date(booking.bookingDate).toLocaleDateString()}</div>
        <div className="detail"><span className="label">Payment:</span>
          {booking.paymentMethod.charAt(0).toUpperCase() + booking.paymentMethod.slice(1)}
        </div>
      </div>
    </div>

    <div className="booking-actions">
      <button onClick={onDownload} className="btn btn-primary">
        Download Ticket
      </button>

      {isUpcoming && (
        <>
          {onEdit && (
            <button onClick={onEdit} className="btn btn-warning">
              Edit
            </button>
          )}
          {onCancel && (
            <button onClick={onCancel} className="btn btn-danger">
              Cancel
            </button>
          )}
        </>
      )}

      {onDelete && (
        <button onClick={()=>onDelete(booking._id)} className="btn btn-danger">
          Delete
        </button>
      )}
    </div>
  </div>
);

export default MyBookings;