import express from 'express';
import { body, validationResult } from 'express-validator';
import Booking from '../models/Booking.js';
import Trip from '../models/Trip.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Create booking
router.post('/', [
  protect,
  body('trip').isMongoId().withMessage('Valid trip ID is required'),
  body('seats').isArray({ min: 1 }).withMessage('At least one seat must be selected'),
  body('seats.*').isInt({ min: 1 }).withMessage('Invalid seat number'),
  body('totalAmount').isInt({ min: 0 }).withMessage('Valid total amount is required')
], async (req, res) => {
  try {
    // console.log(res.json())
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
    
    // Check if seats are within range
    const invalidSeats = seats.filter(seat => seat > tripData.totalSeats || seat < 1);
    if (invalidSeats.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid seat numbers selected'
      });
    }
    
    // Create booking
    const booking = new Booking({
      user: req.user._id,
      trip,
      seats,
      totalAmount,
      paymentMethod: paymentMethod||"card"
    });
        
    // Update available seats
    tripData.availableSeats -= seats.length;
    await tripData.save();
    await booking.save();
    console.log("object2")
    // Populate trip details
    await booking.populate('trip');
    console.log("object3")
    res.status(201).json({
      success: true,
      data: { booking },
      message: 'Booking confirmed successfully'
    });
    console.log("hgfyhfuyjgug")
  } catch (error) {
    
    console.log({error})
    res.status(400).json({
      success: false,
      message: 'Booking failed'
    });

  }
});


router.get('/my-bookings', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('trip')
      .sort({ bookingDate: -1 });
      
    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bookings'
    });
  }
});




router.put('/:id', [
  protect,
  body('seats').isArray({ min: 1 }).withMessage('At least one seat is required'),
  body('seats.*').isInt({ min: 1 }).withMessage('Each seat must be a positive integer')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }

  const { seats } = req.body;

  try {
    
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('trip');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.status !== 'confirmed') {
      return res.status(400).json({ success: false, message: 'Only confirmed bookings can be edited' });
    }

    const tripDate = new Date(booking.trip.date);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (tripDate < today) {
      return res.status(400).json({ success: false, message: 'Cannot edit past trips' });
    }

    
    const invalidSeats = seats.filter(s => s < 1 || s > booking.trip.totalSeats);
    if (invalidSeats.length > 0) {
      return res.status(400).json({ success: false, message: 'Selected seats are out of range' });
    }
    const otherBookings = await Booking.find({
      trip: booking.trip._id,
      status: 'confirmed',
      _id: { $ne: booking._id }
    });

    const takenSeats = otherBookings.flatMap(b => b.seats);
    const newRequestedSeats = seats.filter(s => !booking.seats.includes(s));
    const conflict = newRequestedSeats.some(s => takenSeats.includes(s));

    if (conflict) {
      return res.status(400).json({ success: false, message: 'One or more selected seats are already taken' });
    }

    
    booking.trip.availableSeats += booking.seats.length;

    
    const netChange = seats.length - booking.seats.length;
    if (booking.trip.availableSeats < netChange) {
      return res.status(400).json({ success: false, message: 'Not enough seats available' });
    }
    booking.trip.availableSeats -= netChange;

    // Update booking
    booking.seats = seats;
    booking.totalAmount = seats.length * booking.trip.price;

    await booking.trip.save();
    await booking.save();
    await booking.populate('trip');

    res.json({
      success: true,
      data: booking,
      message: 'Booking updated successfully'
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ success: false, message: 'Failed to update booking' });
  }
});

// Cancel booking
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('trip');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found gytguyguhui'
      });
    }
    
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
    
    
    booking.trip.availableSeats += booking.seats.length;
    await booking.trip.save();
    
    
    booking.status = 'cancelled';
    await booking.save();
    
    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error cancelling booking'
    });
  }
});


// // Delete booking
router.delete('/:id/delete', protect, async (req, res) => {
  console.log("asdfghjkfgvhjb")
  try {
    const booking = await Booking.findById(req.params.id).populate('trip');
    console.log("hit me")
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check user authorization
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this booking'
      });
    }

    // If booking not cancelled, restore seats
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
    console.error('Error deleting booking:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting booking'
    });
  }
});




export default router;