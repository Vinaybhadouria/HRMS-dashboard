import express from 'express';
import { body, validationResult } from 'express-validator';
import Trip from '../models/Trip.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Get all trips
router.get('/', async (req, res) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: trips
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching trips'
    });
  }
});

// Get single trip
router.get('/:id', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }
    res.json({
      success: true,
      data: trip
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching trip'
    });
  }
});

// Add new trip (Admin only)
router.post('/', [
  
  protect,
  admin,
  body('from').notEmpty().withMessage('Source is required'),
  body('to').notEmpty().withMessage('Destination is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
  body('totalSeats').isInt({ min: 1 }).withMessage('Total seats must be at least 1')
], async (req, res) => {
  try {
    console.log("what1")
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg
      });
    }

    const { from, to, date, time, price, totalSeats } = req.body;
    
    const trip = new Trip({
      from,
      to,
      date,
      time,
      price,
      totalSeats
    });
    
    await trip.save();
    
    res.status(201).json({
      success: true,
      data: trip,
      message: 'Trip added successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating trip'
    });
  }
});

// Update trip (Admin only)
router.put('/:id', [
  protect,
  admin,
  body('from').optional().notEmpty().withMessage('Source cannot be empty'),
  body('to').optional().notEmpty().withMessage('Destination cannot be empty'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Valid price is required'),
  body('totalSeats').optional().isInt({ min: 1 }).withMessage('Total seats must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg
      });
    }

    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }
    
    res.json({
      success: true,
      data: trip,
      message: 'Trip updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating trip'
    });
  }
});

// Delete trip (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);
    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Trip deleted successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error deleting trip'
    });
  }
});

export default router;