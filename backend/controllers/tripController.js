import Trip from '../models/Trip.js';
import { validationResult } from 'express-validator';

// @desc    Get all trips
// @route   GET /api/trips
// @access  Public
export const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: trips.length,
      data: trips
    });

  } catch (error) {
    console.error('Get trips error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching trips'
    });
  }
};

// @desc    Get single trip
// @route   GET /api/trips/:id
// @access  Public
export const getTrip = async (req, res) => {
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
    console.error('Get trip error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching trip'
    });
  }
};

// @desc    Create new trip
// @route   POST /api/trips
// @access  Private/Admin
export const createTrip = async (req, res) => {
  try {
    console.log('Create trip request:', req.body);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg
      });
    }

    const { from, to, date, time, price, totalSeats,availableSeats } = req.body;

    const trip = new Trip({
      from,
      to,
      date,  
      time,
      price,
      totalSeats,
      availableSeats
    });

    await trip.save();

    console.log('Trip created successfully:', trip._id);

    res.status(201).json({
      success: true,
      data: trip,
      message: 'Trip created successfully'
    });

  } catch (error) {
    console.error('Create trip error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating trip: ' + error.message
    });
  }
};

// @desc    Update trip
// @route   PUT /api/trips/:id
// @access  Private/Admin
export const updateTrip = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg
      });
    }

    let trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    // Calculate new available seats if totalSeats is being updated
    if (req.body.totalSeats && req.body.totalSeats !== trip.totalSeats) {
      const seatsDifference = req.body.totalSeats - trip.totalSeats;
      req.body.availableSeats = Math.max(0, trip.availableSeats + seatsDifference);
    }

    trip = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: trip,
      message: 'Trip updated successfully'
    });

  } catch (error) {
    console.error('Update trip error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating trip'
    });
  }
};

// @desc    Delete trip
// @route   DELETE /api/trips/:id
// @access  Private/Admin
export const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    await Trip.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Trip deleted successfully'
    });

  } catch (error) {
    console.error('Delete trip error:', error);
    res.status(400).json({
      success: false,
      message: 'Error deleting trip'
    });
  }
};

// @desc    Search trips
// @route   GET /api/trips/search
// @access  Public
export const searchTrips = async (req, res) => {
  try {
    const { from, to, date } = req.query;
    let query = {};

    if (from) {
      query.from = { $regex: from, $options: 'i' };
    }

    if (to) {
      query.to = { $regex: to, $options: 'i' };
    }

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      
      query.date = {
        $gte: startDate,
        $lt: endDate
      };
    }

    const trips = await Trip.find(query).sort({ date: 1 });

    res.json({
      success: true,
      count: trips.length,
      data: trips
    });

  } catch (error) {
    console.error('Search trips error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while searching trips'
    });
  }
};