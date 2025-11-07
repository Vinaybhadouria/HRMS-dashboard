import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
  from: {
    type: String,
    required: [true, 'Source is required'],
    trim: true
  },
  to: {
    type: String,
    required: [true, 'Destination is required'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Date is required']
  },
  time: {
    type: String,
    required: [true, 'Time is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  totalSeats: {
    type: Number,
    required: [true, 'Total seats is required'],
    min: [1, 'Total seats must be at least 1']
  },
  availableSeats: {
    type: Number,
    default:100,
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

tripSchema.pre('save', function(next) {
  if (this.isNew) {
    this.availableSeats = this.totalSeats;
  }
  next();
});

export default mongoose.model('Trip', tripSchema);