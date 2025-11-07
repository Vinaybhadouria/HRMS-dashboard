import Booking from '../models/Booking.js';
import Trip from '../models/Trip.js';
import { validationResult } from 'express-validator';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res) => {
  try {
    console.log('Create booking request:', req.body);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg
      });
    }

    const { trip, seats, totalAmount, paymentMethod } = req.body;

    // Check if trip exists
    const tripData = await Trip.findById(trip);
    if (!tripData) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    // Check seat availability
    if (seats.length > tripData.availableSeats) {
      return res.status(400).json({
        success: false,
        message: 'Not enough seats available'
      });
    }

    // Validate seat numbers
    const invalidSeats = seats.filter(seat => seat > tripData.totalSeats || seat < 1);
    if (invalidSeats.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid seat numbers selected'
      });
    }

    // Check for duplicate seat bookings for the same trip
    const existingBookings = await Booking.find({ 
      trip, 
      status: 'confirmed' 
    });
    
    const bookedSeats = existingBookings.flatMap(booking => booking.seats);
    const duplicateSeats = seats.filter(seat => bookedSeats.includes(seat));
    
    if (duplicateSeats.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Seats ${duplicateSeats.join(', ')} are already booked`
      });
    }

    // Create booking
    const booking = new Booking({
      user: req.user._id,
      trip,
      seats,
      totalAmount,
      paymentMethod: paymentMethod || 'card'
    });

    // Update available seats
    tripData.availableSeats -= seats.length;
    await tripData.save();
    
    await booking.save();
    await booking.populate('trip');

    console.log('Booking created successfully:', booking._id);

    res.status(201).json({
      success: true,
      data: { booking },
      message: 'Booking confirmed successfully'
    });

  } catch (error) {
    console.error('Create booking error:', error);
    res.status(400).json({
      success: false,
      message: 'Booking failed: ' + error.message
    });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('trip')
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bookings'
    });
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('trip')
      .populate('user', 'name email')
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bookings'
    });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('trip');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns the booking
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled'
      });
    }

    // Check if trip date is in the future
    const tripDate = new Date(booking.trip.date);
    const today = new Date();
    if (tripDate < today) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel past trips'
      });
    }

    // Restore seats
    booking.trip.availableSeats += booking.seats.length;
    await booking.trip.save();

    // Update booking status
    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });

  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(400).json({
      success: false,
      message: 'Error cancelling booking: ' + error.message
    });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
export const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('trip')
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns the booking or is admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this booking'
      });
    }

    res.json({
      success: true,
      data: booking
    });

  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching booking'
    });
  }
};

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private (User or Admin)
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('trip');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns the booking or is admin
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this booking'
      });
    }

    // Restore seats if booking not cancelled
    if (booking.status !== 'cancelled') {
      booking.trip.availableSeats += booking.seats.length;
      await booking.trip.save();
    }

    // Delete booking
    await booking.deleteOne();

    res.json({
      success: true,
      message: 'Booking deleted successfully'
    });

  } catch (error) {
    console.error('Delete booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting booking: ' + error.message
    });
  }
};
